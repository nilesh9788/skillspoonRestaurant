import { menuItems, type MenuItem } from "./menu-data"

interface VoiceCommandResult {
  success: boolean
  items: Array<{
    menuItem: MenuItem
    quantity: number
    modifications?: string[]
  }>
  confidence: number
  message: string
  suggestions?: string[]
  commandType?: "add" | "remove"
}

interface MenuItemMatch {
  item: MenuItem
  confidence: number
  matchType: "exact" | "fuzzy" | "phonetic"
}

class VoiceCommandProcessor {
  private itemAliases: Record<string, string[]> = {
    // Main Course - Non-Veg
    "Butter Chicken": [
      "butter chicken",
      "butter chick",
      "buttery chicken",
      "makhani chicken",
      "butter murgh",
      "chicken makhani",
    ],
    "Chicken Tikka Masala": [
      "chicken tikka masala",
      "tikka masala",
      "chicken tikka",
      "tikka",
      "tikka chicken",
      "murgh tikka",
    ],
    "Lamb Rogan Josh": ["lamb rogan josh", "rogan josh", "lamb curry", "gosht rogan josh", "lamb"],
    "Fish Curry": ["fish curry", "machli curry", "fish gravy", "fish masala", "machli"],
    "Chicken Korma": ["chicken korma", "korma", "mild chicken", "chicken korma gravy"],

    // Main Course - Veg
    "Paneer Tikka Masala": [
      "paneer tikka masala",
      "paneer tikka",
      "paneer",
      "cottage cheese tikka",
      "panir tikka",
      "paneer masala",
      "panir",
    ],
    "Palak Paneer": ["palak paneer", "spinach paneer", "palak", "spinach cheese", "paneer spinach"],
    "Malai Kofta": ["malai kofta", "kofta", "cheese balls", "malai"],
    "Baingan Bharta": ["baingan bharta", "eggplant", "brinjal", "baingan"],

    // Rice & Biryani
    "Chicken Biryani": [
      "chicken biryani",
      "biryani",
      "chicken rice",
      "biryani rice",
      "murgh biryani",
      "chicken dum biryani",
    ],
    "Mutton Biryani": ["mutton biryani", "gosht biryani", "lamb biryani", "mutton rice"],
    "Vegetable Biryani": ["vegetable biryani", "veg biryani", "veggie biryani", "mixed veg biryani"],
    "Jeera Rice": ["jeera rice", "cumin rice", "jeera"],
    "Pulao Rice": ["pulao rice", "pulao", "spiced rice"],

    // Dal & Curry
    "Dal Makhani": ["dal makhani", "daal makhani", "black lentils", "creamy dal", "makhani dal"],
    "Dal Tadka": ["dal tadka", "daal tadka", "yellow dal", "tadka dal"],
    "Chana Masala": ["chana masala", "chickpea curry", "chana", "chickpea masala"],
    "Rajma Curry": ["rajma curry", "kidney beans", "rajma", "bean curry"],

    // Breads
    "Butter Naan": ["butter naan", "naan", "buttered naan", "butter bread", "naan bread"],
    "Garlic Naan": ["garlic naan", "garlic bread", "garlic naan bread", "garlic"],
    "Cheese Naan": ["cheese naan", "cheese bread", "paneer naan"],
    "Tandoori Roti": ["tandoori roti", "roti", "wheat bread", "tandoori"],
    "Laccha Paratha": ["laccha paratha", "paratha", "layered bread", "laccha"],

    // Beverages
    "Mango Lassi": ["mango lassi", "mango yogurt", "mango drink", "lassi", "mango"],
    "Sweet Lassi": ["sweet lassi", "lassi", "yogurt drink", "sweet yogurt"],
    "Masala Chai": ["masala chai", "chai", "tea", "spiced tea", "indian tea"],
    "Fresh Lime Soda": ["fresh lime soda", "lime soda", "lime water", "soda", "lime"],
    Buttermilk: ["buttermilk", "chaach", "spiced buttermilk"],

    // Desserts
    "Gulab Jamun": ["gulab jamun", "gulab", "sweet balls", "dessert", "jamun"],
    "Ras Malai": ["ras malai", "rasmalai", "cheese patties", "sweet cheese"],
    Kulfi: ["kulfi", "ice cream", "indian ice cream", "frozen dessert"],
    Kheer: ["kheer", "rice pudding", "payasam", "pudding"],

    // Starters
    "Chicken Tikka": ["chicken tikka", "tikka", "grilled chicken", "murgh tikka"],
    "Paneer Tikka": ["paneer tikka", "paneer", "cottage cheese", "panir tikka"],
    Samosa: ["samosa", "samosas", "pastry", "fried pastry"],
  }

  private removalKeywords = ["remove", "delete", "cancel", "take out", "no", "don't want", "remove from cart"]

  private levenshteinDistance(str1: string, str2: string): number {
    const track = Array(str2.length + 1)
      .fill(null)
      .map(() => Array(str1.length + 1).fill(0))

    for (let i = 0; i <= str1.length; i += 1) {
      track[0][i] = i
    }
    for (let j = 0; j <= str2.length; j += 1) {
      track[j][0] = j
    }

    for (let j = 1; j <= str2.length; j += 1) {
      for (let i = 1; i <= str1.length; i += 1) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1
        track[j][i] = Math.min(track[j][i - 1] + 1, track[j - 1][i] + 1, track[j - 1][i - 1] + indicator)
      }
    }

    return track[str2.length][str1.length]
  }

  private calculateSimilarity(str1: string, str2: string): number {
    const maxLength = Math.max(str1.length, str2.length)
    if (maxLength === 0) return 1
    const distance = this.levenshteinDistance(str1.toLowerCase(), str2.toLowerCase())
    return 1 - distance / maxLength
  }

  private getPhoneticKey(text: string): string {
    let phonetic = text.toLowerCase()
    // Common phonetic variations
    phonetic = phonetic.replace(/ch/g, "c")
    phonetic = phonetic.replace(/sh/g, "s")
    phonetic = phonetic.replace(/th/g, "t")
    phonetic = phonetic.replace(/ph/g, "f")
    phonetic = phonetic.replace(/aa/g, "a")
    phonetic = phonetic.replace(/ee/g, "e")
    phonetic = phonetic.replace(/oo/g, "o")
    phonetic = phonetic.replace(/ii/g, "i")
    phonetic = phonetic.replace(/uu/g, "u")
    // Indian food specific phonetics
    phonetic = phonetic.replace(/panir/g, "paneer")
    phonetic = phonetic.replace(/paneer/g, "panir")
    phonetic = phonetic.replace(/murgh/g, "chicken")
    phonetic = phonetic.replace(/gosht/g, "lamb")
    phonetic = phonetic.replace(/machli/g, "fish")
    return phonetic
  }

  private findBestMatch(searchTerm: string): MenuItemMatch | null {
    const searchLower = searchTerm.toLowerCase().trim()
    let bestMatch: MenuItemMatch | null = null

    for (const menuItem of menuItems) {
      let confidence = 0
      let matchType: "exact" | "fuzzy" | "phonetic" = "fuzzy"

      // Check exact match
      if (menuItem.name.toLowerCase() === searchLower) {
        confidence = 1.0
        matchType = "exact"
      }
      // Check alias match
      else if (this.itemAliases[menuItem.name]) {
        const aliasMatch = this.itemAliases[menuItem.name].find((alias) => alias.toLowerCase() === searchLower)
        if (aliasMatch) {
          confidence = 0.95
          matchType = "exact"
        }
      }

      // Fuzzy matching
      if (confidence < 0.8) {
        const fuzzyScore = this.calculateSimilarity(searchLower, menuItem.name.toLowerCase())
        if (fuzzyScore > confidence) {
          confidence = fuzzyScore
          matchType = "fuzzy"
        }
      }

      // Phonetic matching
      if (confidence < 0.8) {
        const phoneticScore = this.calculateSimilarity(
          this.getPhoneticKey(searchLower),
          this.getPhoneticKey(menuItem.name),
        )
        if (phoneticScore > confidence) {
          confidence = phoneticScore
          matchType = "phonetic"
        }
      }

      // Update best match if this is better
      if (confidence > (bestMatch?.confidence || 0)) {
        bestMatch = { item: menuItem, confidence, matchType }
      }
    }

    // Only return match if confidence is above threshold
    return bestMatch && bestMatch.confidence > 0.65 ? bestMatch : null
  }

  private extractQuantity(command: string): number {
    const numberWords: Record<string, number> = {
      one: 1,
      two: 2,
      three: 3,
      four: 4,
      five: 5,
      six: 6,
      seven: 7,
      eight: 8,
      nine: 9,
      ten: 10,
    }

    // Check for digit numbers
    const digitMatch = command.match(/\b(\d+)\b/)
    if (digitMatch) {
      return Math.max(1, Math.min(10, Number.parseInt(digitMatch[1])))
    }

    // Check for word numbers
    for (const [word, num] of Object.entries(numberWords)) {
      if (command.toLowerCase().includes(word)) {
        return num
      }
    }

    return 1
  }

  private extractModifications(command: string): string[] {
    const modifications: string[] = []
    const modKeywords = {
      "no onion": ["no onion", "without onion"],
      "extra spicy": ["extra spicy", "very spicy", "more spice"],
      "less spicy": ["less spicy", "mild", "not spicy"],
      "no garlic": ["no garlic", "without garlic"],
      "no dairy": ["no dairy", "no milk", "vegan"],
      "extra cheese": ["extra cheese", "more cheese"],
      "less salt": ["less salt", "low salt"],
      "no salt": ["no salt", "salt free"],
    }

    for (const [mod, keywords] of Object.entries(modKeywords)) {
      if (keywords.some((keyword) => command.toLowerCase().includes(keyword))) {
        modifications.push(mod)
      }
    }

    return modifications
  }

  private isRemovalCommand(command: string): boolean {
    return this.removalKeywords.some((keyword) => command.toLowerCase().includes(keyword))
  }

  parseCommand(command: string): VoiceCommandResult {
    const lowerCommand = command.toLowerCase().trim()

    console.log("[v0] Original command:", lowerCommand)

    const isRemovalCmd = this.isRemovalCommand(lowerCommand)

    const cleanCommand = lowerCommand
      .replace(/^(hey\s+)?paytm\s+/i, "") // Remove "hey paytm" or "paytm"
      .replace(/^(order|add|get|want|give\s+me|remove|delete|cancel|take\s+out)\s+/i, "") // Remove action verbs
      .replace(/\s+(please|thanks|thank\s+you)$/i, "") // Remove trailing politeness
      .trim()

    console.log("[v0] Cleaned command:", cleanCommand)

    // Check if it's a valid ordering command
    const isOrderCommand =
      lowerCommand.includes("order") ||
      lowerCommand.includes("add") ||
      lowerCommand.includes("get") ||
      lowerCommand.includes("want") ||
      lowerCommand.includes("give me") ||
      isRemovalCmd

    if (!isOrderCommand) {
      return {
        success: false,
        items: [],
        confidence: 0,
        message: "Please start with 'order', 'add', 'get', or 'remove' followed by the item name.",
        suggestions: ["Try: 'Order 2 butter naan'", "Try: 'Add paneer tikka masala'", "Try: 'Remove butter chicken'"],
      }
    }

    // Split by common separators to handle multiple items
    const itemPhrases = cleanCommand.split(/\s+and\s+|\s*,\s*/)

    const items: VoiceCommandResult["items"] = []
    let totalConfidence = 0
    const failedMatches: string[] = []

    for (const phrase of itemPhrases) {
      if (!phrase.trim()) continue

      console.log("[v0] Searching for phrase:", phrase)

      const match = this.findBestMatch(phrase)

      console.log("[v0] Match result:", match)

      if (match && match.confidence > 0.65) {
        const quantity = this.extractQuantity(phrase)
        const modifications = this.extractModifications(phrase)

        items.push({
          menuItem: match.item,
          quantity,
          modifications: modifications.length > 0 ? modifications : undefined,
        })

        totalConfidence += match.confidence
      } else {
        failedMatches.push(phrase)
      }
    }

    if (items.length === 0) {
      return {
        success: false,
        items: [],
        confidence: 0,
        message: `I couldn't find "${cleanCommand}" in our menu. Please try again.`,
        suggestions: this.getSuggestions(cleanCommand),
      }
    }

    const avgConfidence = totalConfidence / items.length
    const itemNames = items.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(", ")

    return {
      success: true,
      items,
      confidence: avgConfidence,
      message: isRemovalCmd ? `Removed ${itemNames} from your order.` : `Added ${itemNames} to your order.`,
      commandType: isRemovalCmd ? "remove" : "add",
      suggestions: failedMatches.length > 0 ? [`Did you mean: ${this.getSuggestions(failedMatches[0])[0]}`] : undefined,
    }
  }

  private getSuggestions(searchTerm: string): string[] {
    const suggestions: string[] = []
    const matches: Array<{ item: MenuItem; score: number }> = []

    for (const menuItem of menuItems) {
      const score = this.calculateSimilarity(searchTerm.toLowerCase(), menuItem.name.toLowerCase())
      if (score > 0.5) {
        matches.push({ item: menuItem, score })
      }
    }

    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((m) => m.item.name)
  }

  getAllMenuItems(): MenuItem[] {
    return menuItems
  }

  getItemsByCategory(category: string): MenuItem[] {
    return menuItems.filter((item) => item.category === category)
  }
}

export const voiceCommandProcessor = new VoiceCommandProcessor()
export type { VoiceCommandResult }
