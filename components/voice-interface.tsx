// "use client"

// import { useState, useEffect, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Mic, MicOff, Volume2, Loader2, AlertCircle, CheckCircle2, Smartphone } from 'lucide-react'
// import { cn } from "@/lib/utils"
// import { voiceCommandProcessor } from "@/lib/voice-command-processor"
// import type SpeechRecognition from "speech-recognition"
// import { useOrderManager } from "@/hooks/use-order-manager"

// interface VoiceInterfaceProps {
//   onOrderUpdate: (order: any) => void
//   onOrderRemove?: (itemName: string, quantity?: number) => void
//   orders: any[]
//   tableNumber?: number
// }

// type VoiceState = "idle" | "listening" | "processing" | "speaking" | "success" | "error"

// export function VoiceInterface({ onOrderUpdate, onOrderRemove, orders, tableNumber = 1 }: VoiceInterfaceProps) {
//   const [voiceState, setVoiceState] = useState<VoiceState>("idle")
//   const [transcript, setTranscript] = useState("")
//   const [response, setResponse] = useState("")
//   const [isSupported, setIsSupported] = useState(false)
//   const [lastConfidence, setLastConfidence] = useState(0)
//   const [commandHistory, setCommandHistory] = useState<Array<{ command: string; success: boolean }>>([])
//   const [isMobile, setIsMobile] = useState(false)
//   const [permissionDenied, setPermissionDenied] = useState(false)
//   const recognitionRef = useRef<SpeechRecognition | null>(null)
//   const synthRef = useRef<SpeechSynthesis | null>(null)

//   const { addOrder } = useOrderManager()

//   useEffect(() => {
//     // Check if speech recognition is supported
//     if (typeof window !== "undefined") {
//       const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
//       const speechSynthesis = window.speechSynthesis
      
//       const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
//       setIsMobile(isMobileDevice)

//       if (SpeechRecognition && speechSynthesis) {
//         setIsSupported(true)
//         recognitionRef.current = new SpeechRecognition()
//         synthRef.current = speechSynthesis

//         recognitionRef.current.continuous = false
//         recognitionRef.current.interimResults = true
//         recognitionRef.current.lang = "en-IN"
//         recognitionRef.current.maxAlternatives = 3

//         recognitionRef.current.onstart = () => {
//           setVoiceState("listening")
//           setTranscript("")
//           setPermissionDenied(false)
//         }

//         recognitionRef.current.onresult = (event) => {
//           const current = event.resultIndex
//           const transcript = event.results[current][0].transcript
//           setTranscript(transcript)

//           if (event.results[current].isFinal) {
//             processVoiceCommand(transcript)
//           }
//         }

//         recognitionRef.current.onerror = (event) => {
//           console.error("[v0] Speech recognition error:", event.error)
          
//           if (event.error === "not-allowed" || event.error === "permission-denied") {
//             setPermissionDenied(true)
//             setVoiceState("error")
//             setResponse("Microphone permission denied. Please enable microphone access in your browser settings.")
//           } else {
//             setVoiceState("error")
//             setResponse(`Error: ${event.error}. Please try again.`)
//           }
//           setTimeout(() => setVoiceState("idle"), 2000)
//         }

//         recognitionRef.current.onend = () => {
//           if (voiceState === "listening") {
//             setVoiceState("idle")
//           }
//         }
//       }
//     }

//     return () => {
//       if (recognitionRef.current) {
//         recognitionRef.current.stop()
//       }
//     }
//   }, [voiceState])

//   const startListening = async () => {
//     if (recognitionRef.current && voiceState === "idle") {
//       try {
//         if (isMobile) {
//           try {
//             const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
//             stream.getTracks().forEach(track => track.stop())
//           } catch (err) {
//             console.error("[v0] Microphone permission error:", err)
//             setPermissionDenied(true)
//             setVoiceState("error")
//             setResponse("Please enable microphone access in your browser settings to use voice ordering.")
//             setTimeout(() => setVoiceState("idle"), 3000)
//             return
//           }
//         }
//         recognitionRef.current.start()
//       } catch (err) {
//         console.error("[v0] Error starting voice recognition:", err)
//         setVoiceState("error")
//         setResponse("Unable to start microphone. Please try again.")
//         setTimeout(() => setVoiceState("idle"), 2000)
//       }
//     }
//   }

//   const stopListening = () => {
//     if (recognitionRef.current && voiceState === "listening") {
//       recognitionRef.current.stop()
//       setVoiceState("idle")
//     }
//   }

//   const processVoiceCommand = async (command: string) => {
//     setVoiceState("processing")

//     const result = voiceCommandProcessor.parseCommand(command)

//     console.log("[v0] Voice command result:", result)

//     // Add to command history
//     setCommandHistory((prev) => [{ command, success: result.success }, ...prev.slice(0, 9)])

//     if (result.success) {
//       let responseText = result.message

//       if (result.commandType === "remove") {
//         const itemsToRemove = result.items
//         let removedCount = 0
//         const notFoundItems: string[] = []

//         for (const item of itemsToRemove) {
//           const orderItem = orders.find((order) => order.item === item.menuItem.name)

//           if (orderItem) {
//             const quantityToRemove = Math.min(item.quantity, orderItem.quantity)
//             console.log("[v0] Removing", quantityToRemove, "units of:", item.menuItem.name)
//             if (onOrderRemove) {
//               onOrderRemove(item.menuItem.name, quantityToRemove)
//             }
//             removedCount += quantityToRemove
//           } else {
//             console.log("[v0] Item not found in cart:", item.menuItem.name)
//             notFoundItems.push(item.menuItem.name)
//           }
//         }

//         if (removedCount > 0 && notFoundItems.length === 0) {
//           responseText = `Removed ${removedCount} item${removedCount > 1 ? "s" : ""} from your order.`
//         } else if (removedCount > 0 && notFoundItems.length > 0) {
//           responseText = `Removed ${removedCount} item${removedCount > 1 ? "s" : ""}. ${notFoundItems.join(", ")} not found in your order.`
//         } else if (notFoundItems.length > 0) {
//           responseText = `${notFoundItems.join(", ")} not found in your order. Please check your current order.`
//           setVoiceState("error")
//           setResponse(responseText)
//           speakResponse(responseText)
//           setTimeout(() => setVoiceState("idle"), 3000)
//           return
//         }
//       } else {
//         // Add items to order
//         for (const item of result.items) {
//           const newOrder = {
//             id: Date.now() + Math.random(),
//             item: item.menuItem.name,
//             quantity: item.quantity,
//             price: item.menuItem.price,
//             modifications: item.modifications,
//           }
//           console.log("[v0] Adding item:", newOrder)
//           onOrderUpdate(newOrder)
//         }
//       }

//       // Add confidence indicator
//       if (result.confidence < 0.8) {
//         responseText += ` (Confidence: ${Math.round(result.confidence * 100)}%)`
//       }

//       setLastConfidence(result.confidence)
//       setVoiceState("success")
//       setResponse(responseText)

//       // Speak confirmation
//       speakResponse(responseText)

//       // Reset to idle after 2 seconds
//       setTimeout(() => setVoiceState("idle"), 2000)
//     } else {
//       setVoiceState("error")
//       let errorMessage = result.message

//       if (result.suggestions && result.suggestions.length > 0) {
//         errorMessage += ` Try: "${result.suggestions[0]}"`
//       }

//       setResponse(errorMessage)
//       speakResponse(result.message)

//       // Reset to idle after 3 seconds
//       setTimeout(() => setVoiceState("idle"), 3000)
//     }
//   }

//   const speakResponse = (text: string) => {
//     if (synthRef.current) {
//       // Cancel any ongoing speech
//       synthRef.current.cancel()

//       const utterance = new SpeechSynthesisUtterance(text)
//       utterance.rate = 0.9
//       utterance.pitch = 1
//       utterance.volume = 0.8
//       utterance.lang = "en-IN"

//       utterance.onend = () => {
//         if (voiceState === "success" || voiceState === "error") {
//           setVoiceState("idle")
//         }
//       }

//       synthRef.current.speak(utterance)
//     }
//   }

//   if (!isSupported) {
//     return (
//       <Card className="mt-8">
//         <CardContent className="p-6 text-center">
//           <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
//             <Smartphone className="w-6 h-6 text-red-600" />
//           </div>
//           <p className="text-muted-foreground font-medium mb-2">Voice recognition is not supported</p>
//           <p className="text-sm text-muted-foreground">
//             Please use Chrome, Safari, Edge, or Firefox for the best experience.
//           </p>
//         </CardContent>
//       </Card>
//     )
//   }

//   return (
//     <div className="space-y-6">
//       {/* Voice Status */}
//       <Card>
//         <CardContent className="p-6 text-center">
//           <div className="mb-4">
//             <Badge
//               variant={
//                 voiceState === "idle"
//                   ? "secondary"
//                   : voiceState === "success"
//                     ? "default"
//                     : voiceState === "error"
//                       ? "destructive"
//                       : "default"
//               }
//               className="mb-2"
//             >
//               {voiceState === "idle" && "Ready to listen"}
//               {voiceState === "listening" && "Listening..."}
//               {voiceState === "processing" && "Processing..."}
//               {voiceState === "speaking" && "Speaking..."}
//               {voiceState === "success" && "Order Updated!"}
//               {voiceState === "error" && "Try Again"}
//             </Badge>
//           </div>

//           {/* Voice Animation */}
//           <div className="relative mb-6">
//             <div
//               className={cn(
//                 "w-24 h-24 mx-auto rounded-full flex items-center justify-center transition-all duration-300",
//                 voiceState === "idle" && "bg-muted",
//                 voiceState === "listening" && "bg-primary",
//                 voiceState === "processing" && "bg-secondary",
//                 voiceState === "speaking" && "bg-accent",
//                 voiceState === "success" && "bg-green-100",
//                 voiceState === "error" && "bg-red-100",
//               )}
//             >
//               {voiceState === "listening" && (
//                 <>
//                   <div className="absolute inset-0 rounded-full bg-primary opacity-20 pulse-ring"></div>
//                   <div className="absolute inset-2 rounded-full bg-primary opacity-40 pulse-ring"></div>
//                 </>
//               )}

//               {voiceState === "processing" ? (
//                 <Loader2 className="w-8 h-8 text-secondary-foreground animate-spin" />
//               ) : voiceState === "speaking" ? (
//                 <Volume2 className="w-8 h-8 text-accent-foreground" />
//               ) : voiceState === "success" ? (
//                 <CheckCircle2 className="w-8 h-8 text-green-600" />
//               ) : voiceState === "error" ? (
//                 <AlertCircle className="w-8 h-8 text-red-600" />
//               ) : voiceState === "listening" ? (
//                 <div className="flex items-center gap-1">
//                   {[...Array(5)].map((_, i) => (
//                     <div key={i} className="w-1 h-6 bg-primary-foreground rounded-full voice-wave"></div>
//                   ))}
//                 </div>
//               ) : (
//                 <Mic className="w-8 h-8 text-muted-foreground" />
//               )}
//             </div>
//           </div>

//           {/* Voice Control Button */}
//           <Button
//             size="lg"
//             onClick={voiceState === "listening" ? stopListening : startListening}
//             disabled={voiceState === "processing" || voiceState === "speaking"}
//             className="w-full"
//           >
//             {voiceState === "listening" ? (
//               <>
//                 <MicOff className="w-5 h-5 mr-2" />
//                 Stop Listening
//               </>
//             ) : (
//               <>
//                 <Mic className="w-5 h-5 mr-2" />
//                 Say "Order..." or "Remove..."
//               </>
//             )}
//           </Button>

//           {/* Confidence Indicator */}
//           {lastConfidence > 0 && lastConfidence < 1 && (
//             <div className="mt-3 text-xs text-muted-foreground">Confidence: {Math.round(lastConfidence * 100)}%</div>
//           )}

//           {permissionDenied && isMobile && (
//             <Card className="mt-4 bg-yellow-50 border-yellow-200">
//               <CardContent className="p-4">
//                 <h4 className="font-medium text-sm mb-2 text-yellow-900">Enable Microphone Access</h4>
//                 <p className="text-xs text-yellow-800 mb-3">
//                   {navigator.userAgent.includes("iPhone") || navigator.userAgent.includes("iPad")
//                     ? "Go to Settings → Safari → Microphone and allow access"
//                     : "Go to Settings → Apps → Your Browser → Permissions → Microphone"}
//                 </p>
//                 <Button 
//                   size="sm" 
//                   variant="outline" 
//                   onClick={() => window.location.reload()}
//                   className="w-full text-xs"
//                 >
//                   Refresh After Enabling
//                 </Button>
//               </CardContent>
//             </Card>
//           )}
//         </CardContent>
//       </Card>

//       {/* Transcript Display */}
//       {transcript && (
//         <Card>
//           <CardContent className="p-4">
//             <h3 className="font-semibold mb-2 text-sm text-muted-foreground">You said:</h3>
//             <p className="text-foreground">{transcript}</p>
//           </CardContent>
//         </Card>
//       )}

//       {/* Response Display */}
//       {response && (
//         <Card
//           className={cn(
//             voiceState === "error" && "border-red-200 bg-red-50",
//             voiceState === "success" && "border-green-200 bg-green-50",
//           )}
//         >
//           <CardContent className="p-4">
//             <h3 className="font-semibold mb-2 text-sm text-muted-foreground">Hey Paytm:</h3>
//             <p className="text-foreground">{response}</p>
//           </CardContent>
//         </Card>
//       )}

//       {/* Quick Commands */}
//       <Card>
//         <CardContent className="p-4">
//           <h3 className="font-semibold mb-3 text-sm">Try saying:</h3>
//           <div className="space-y-2 text-sm text-muted-foreground">
//             <p>"Order 2 butter naan"</p>
//             <p>"Add paneer tikka masala"</p>
//             <p>"Get mango lassi and samosa"</p>
//             <p>"I want 3 garlic naan, no onion"</p>
//             <p>"Remove butter chicken"</p>
//             <p>"Delete 2 gulab jamun"</p>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Current Order Summary */}
//       {orders.length > 0 && (
//         <Card>
//           <CardContent className="p-4">
//             <h3 className="font-semibold mb-3">Current Order:</h3>
//             <div className="space-y-2">
//               {orders.map((order) => (
//                 <div key={order.id} className="flex justify-between items-center text-sm">
//                   <div>
//                     <span>
//                       {order.quantity}x {order.item}
//                     </span>
//                     {order.modifications && (
//                       <div className="text-xs text-muted-foreground mt-1">{order.modifications.join(", ")}</div>
//                     )}
//                   </div>
//                   <span className="font-medium">₹{order.price * order.quantity}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="border-t pt-2 mt-3">
//               <div className="flex justify-between items-center font-semibold">
//                 <span>Total:</span>
//                 <span>₹{orders.reduce((sum, order) => sum + order.price * order.quantity, 0)}</span>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       )}

//       {/* Command History */}
//       {commandHistory.length > 0 && (
//         <Card>
//           <CardContent className="p-4">
//             <h3 className="font-semibold mb-3 text-sm">Recent Commands:</h3>
//             <div className="space-y-2 max-h-32 overflow-y-auto">
//               {commandHistory.map((cmd, idx) => (
//                 <div key={idx} className="flex items-center gap-2 text-xs">
//                   {cmd.success ? (
//                     <CheckCircle2 className="w-3 h-3 text-green-600" />
//                   ) : (
//                     <AlertCircle className="w-3 h-3 text-red-600" />
//                   )}
//                   <span className="text-muted-foreground truncate">{cmd.command}</span>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   )
// }








"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mic,
  MicOff,
  Volume2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Smartphone,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { voiceCommandProcessor } from "@/lib/voice-command-processor"
import { useOrderManager } from "@/hooks/use-order-manager"

type VoiceState = "idle" | "listening" | "processing" | "speaking" | "success" | "error"

interface VoiceInterfaceProps {
  onOrderUpdate: (order: any) => void
  onOrderRemove?: (itemName: string, quantity?: number) => void
  orders: any[]
  tableNumber?: number
}

export function VoiceInterface({
  onOrderUpdate,
  onOrderRemove,
  orders,
  tableNumber = 1,
}: VoiceInterfaceProps) {
  const [voiceState, setVoiceState] = useState<VoiceState>("idle")
  const [transcript, setTranscript] = useState("")
  const [response, setResponse] = useState("")
  const [isSupported, setIsSupported] = useState(false)
  const [lastConfidence, setLastConfidence] = useState(0)
  const [commandHistory, setCommandHistory] = useState<Array<{ command: string; success: boolean }>>([])
  const [isMobileDevice, setIsMobileDevice] = useState(false)
  const [permissionDenied, setPermissionDenied] = useState(false)

  const recognitionRef = useRef<InstanceType<any> | null>(null) // SpeechRecognition instance
  const synthRef = useRef<SpeechSynthesis | null>(null)
  const userGestureRef = useRef(false) // ensure start is direct user gesture

  const { addOrder } = useOrderManager()

  // Utility to get native SpeechRecognition constructor (webkit prefix handled)
  const getSpeechRecognition = () => {
    if (typeof window === "undefined") return null
    // @ts-ignore
    return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null
  }

  useEffect(() => {
    // detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    )
    setIsMobileDevice(isMobile)

    // detect support
    const SR = getSpeechRecognition()
    const speechSynthesis = typeof window !== "undefined" ? window.speechSynthesis : null

    if (SR && speechSynthesis) {
      setIsSupported(true)
      synthRef.current = speechSynthesis

      // create recognition instance lazily here so we can attach events once
      recognitionRef.current = new SR()
      const recognition = recognitionRef.current

      // Basic config
      recognition.continuous = false // single-shot
      recognition.interimResults = true
      recognition.lang = "en-IN"
      recognition.maxAlternatives = 3

      // Event handlers
      recognition.onstart = () => {
        setVoiceState("listening")
        setTranscript("")
        setPermissionDenied(false)
      }

      recognition.onresult = (event: any) => {
        // choose the latest result
        const idx = event.resultIndex
        const raw = event.results[idx][0]
        const interimTranscript = Array.from(event.results)
          .slice(event.resultIndex)
          .map((r: any) => r[0].transcript)
          .join("")
        // update UI with interim
        setTranscript(interimTranscript || raw.transcript || "")

        if (event.results[idx].isFinal) {
          // final transcript
          const finalText = event.results[idx][0].transcript.trim()
          setTranscript(finalText)
          // Process after a small debounce to allow UI update
          setTimeout(() => processVoiceCommand(finalText), 50)
        }
      }

      recognition.onerror = (evt: any) => {
        console.error("[v0] SpeechRecognition error:", evt.error)
        if (evt.error === "not-allowed" || evt.error === "permission-denied") {
          setPermissionDenied(true)
          setVoiceState("error")
          setResponse("Microphone permission denied. Allow microphone in your browser settings.")
        } else if (evt.error === "no-speech") {
          setVoiceState("idle")
          setResponse("No speech detected. Try again.")
        } else {
          setVoiceState("error")
          setResponse(`Speech error: ${evt.error}`)
        }
        // reset to idle after showing error
        setTimeout(() => setVoiceState("idle"), 2000)
      }

      recognition.onend = () => {
        // only set idle when we were listening (avoid collisions)
        if (voiceState === "listening") {
          setVoiceState("idle")
        }
      }
    } else {
      setIsSupported(false)
    }

    return () => {
      // cleanup
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null
          recognitionRef.current.onend = null
          recognitionRef.current.onerror = null
          recognitionRef.current.onstart = null
          recognitionRef.current = null
        } catch {}
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // run once

  // Start listening — must be called inside a direct user gesture (button click)
  const startListening = async () => {
    // mark that start was triggered directly by the user
    userGestureRef.current = true

    if (!getSpeechRecognition()) {
      // Not supported
      setIsSupported(false)
      setResponse(
        "Browser does not support native SpeechRecognition. Use Chrome on Android/desktop or Edge/Chrome on desktop.",
      )
      setTimeout(() => setResponse(""), 3000)
      return
    }

    if (voiceState !== "idle") return

    // On some mobile browsers we must request microphone permission first using getUserMedia,
    // otherwise SpeechRecognition can immediately fail with permission error.
    try {
      // request audio permission (this will prompt user on mobile)
      // but only do this if we detect mobile to reduce extra prompt on desktop
      if (isMobileDevice && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
          // Stop tracks immediately — we only used this to obtain permission
          stream.getTracks().forEach((t) => t.stop())
        } catch (err) {
          console.error("[v0] Mic permission denied (getUserMedia):", err)
          setPermissionDenied(true)
          setVoiceState("error")
          setResponse("Please enable microphone access in your browser settings.")
          setTimeout(() => setVoiceState("idle"), 2000)
          return
        }
      }

      // start recognition
      recognitionRef.current?.start()
      // onstart will set voiceState to listening
    } catch (err: any) {
      console.error("[v0] Error starting recognition:", err)
      setVoiceState("error")
      setResponse("Unable to start microphone. Please try again.")
      setTimeout(() => setVoiceState("idle"), 2000)
    }
  }

  // Stop listening
  const stopListening = () => {
    try {
      recognitionRef.current?.stop()
    } catch (err) {
      console.warn("[v0] Error stopping recognition:", err)
    } finally {
      setVoiceState("idle")
    }
  }

  // Process the recognized text (same as your original logic)
  const processVoiceCommand = async (command: string) => {
    if (!command || command.trim().length === 0) {
      setResponse("Didn't hear anything. Try again.")
      setTimeout(() => setVoiceState("idle"), 1200)
      return
    }

    setVoiceState("processing")
    setResponse("")

    // parse using your voiceCommandProcessor
    const result = voiceCommandProcessor.parseCommand(command)
    console.log("[v0] Voice command result:", result)

    // save to history
    setCommandHistory((prev) => [{ command, success: result.success }, ...prev.slice(0, 9)])

    if (result.success) {
      let responseText = result.message

      if (result.commandType === "remove") {
        const itemsToRemove = result.items
        let removedCount = 0
        const notFoundItems: string[] = []

        for (const item of itemsToRemove) {
          const orderItem = orders.find((o) => o.item === item.menuItem.name)
          if (orderItem) {
            const quantityToRemove = Math.min(item.quantity, orderItem.quantity)
            if (onOrderRemove) onOrderRemove(item.menuItem.name, quantityToRemove)
            removedCount += quantityToRemove
          } else {
            notFoundItems.push(item.menuItem.name)
          }
        }

        if (removedCount > 0 && notFoundItems.length === 0) {
          responseText = `Removed ${removedCount} item${removedCount > 1 ? "s" : ""} from your order.`
        } else if (removedCount > 0 && notFoundItems.length > 0) {
          responseText = `Removed ${removedCount} item${removedCount > 1 ? "s" : ""}. ${notFoundItems.join(
            ", ",
          )} not found in your order.`
        } else if (notFoundItems.length > 0) {
          responseText = `${notFoundItems.join(", ")} not found in your order.`
          setVoiceState("error")
          setResponse(responseText)
          speakResponse(responseText)
          setTimeout(() => setVoiceState("idle"), 2000)
          return
        }
      } else {
        // add items
        for (const item of result.items) {
          const newOrder = {
            id: Date.now() + Math.random(),
            item: item.menuItem.name,
            quantity: item.quantity,
            price: item.menuItem.price,
            modifications: item.modifications,
          }
          if (onOrderUpdate) onOrderUpdate(newOrder)
        }
      }

      // confidence indicator
      if (result.confidence < 0.8) {
        responseText += ` (Confidence: ${Math.round(result.confidence * 100)}%)`
      }

      setLastConfidence(result.confidence)
      setVoiceState("success")
      setResponse(responseText)
      speakResponse(responseText)

      // quick reset
      setTimeout(() => setVoiceState("idle"), 2000)
    } else {
      setVoiceState("error")
      let errorMessage = result.message
      if (result.suggestions && result.suggestions.length > 0) {
        errorMessage += ` Try: "${result.suggestions[0]}"`
      }
      setResponse(errorMessage)
      speakResponse(errorMessage)
      setTimeout(() => setVoiceState("idle"), 3000)
    }
  }

  // Text-to-speech
  const speakResponse = (text: string) => {
    if (!window || !window.speechSynthesis) return
    try {
      synthRef.current?.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.95
      u.pitch = 1
      u.volume = 0.9
      u.lang = "en-IN"
      u.onend = () => {
        if (voiceState === "success" || voiceState === "error") {
          setVoiceState("idle")
        }
      }
      synthRef.current?.speak(u)
    } catch (err) {
      console.warn("[v0] speak error", err)
    }
  }

  // UI when SpeechRecognition not supported
  if (!isSupported) {
    return (
      <Card className="mt-8">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Smartphone className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-muted-foreground font-medium mb-2">Native voice recognition not supported</p>
          <p className="text-sm text-muted-foreground mb-4">
            For the best native experience, open this app in Chrome (desktop or Android) or Edge on desktop. iOS Safari
            has limited native speech-recognition support.
          </p>
          <div className="flex gap-2 justify-center">
            <Button variant="outline" onClick={() => window.location.reload()}>
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Main UI
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 text-center">
          <div className="mb-4">
            <Badge
              variant={
                voiceState === "idle" ? "secondary" : voiceState === "success" ? "default" : voiceState === "error"
                  ? "destructive"
                  : "default"
              }
              className="mb-2"
            >
              {voiceState === "idle" && "Ready to listen"}
              {voiceState === "listening" && "Listening..."}
              {voiceState === "processing" && "Processing..."}
              {voiceState === "speaking" && "Speaking..."}
              {voiceState === "success" && "Order Updated!"}
              {voiceState === "error" && "Try Again"}
            </Badge>
          </div>

          <div className="relative mb-6">
            <div
              className={cn(
                "w-24 h-24 mx-auto rounded-full flex items-center justify-center transition-all duration-300",
                voiceState === "idle" && "bg-muted",
                voiceState === "listening" && "bg-primary",
                voiceState === "processing" && "bg-secondary",
                voiceState === "speaking" && "bg-accent",
                voiceState === "success" && "bg-green-100",
                voiceState === "error" && "bg-red-100",
              )}
            >
              {voiceState === "processing" ? (
                <Loader2 className="w-8 h-8 text-secondary-foreground animate-spin" />
              ) : voiceState === "speaking" ? (
                <Volume2 className="w-8 h-8 text-accent-foreground" />
              ) : voiceState === "success" ? (
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              ) : voiceState === "error" ? (
                <AlertCircle className="w-8 h-8 text-red-600" />
              ) : voiceState === "listening" ? (
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-6 bg-primary-foreground rounded-full voice-wave"></div>
                  ))}
                </div>
              ) : (
                <Mic className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
          </div>

          <Button
            size="lg"
            onClick={() => (voiceState === "listening" ? stopListening() : startListening())}
            disabled={voiceState === "processing" || voiceState === "speaking"}
            className="w-full"
          >
            {voiceState === "listening" ? (
              <>
                <MicOff className="w-5 h-5 mr-2" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="w-5 h-5 mr-2" />
                Say "Order..." or "Remove..."
              </>
            )}
          </Button>

          {lastConfidence > 0 && lastConfidence < 1 && (
            <div className="mt-3 text-xs text-muted-foreground">Confidence: {Math.round(lastConfidence * 100)}%</div>
          )}

          {permissionDenied && isMobileDevice && (
            <Card className="mt-4 bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <h4 className="font-medium text-sm mb-2 text-yellow-900">Enable Microphone Access</h4>
                <p className="text-xs text-yellow-800 mb-3">
                  {navigator.userAgent.includes("iPhone") || navigator.userAgent.includes("iPad")
                    ? "Go to Settings → Safari → Microphone and allow access"
                    : "Go to Settings → Apps → Your Browser → Permissions → Microphone"}
                </p>
                <Button size="sm" variant="outline" onClick={() => window.location.reload()} className="w-full text-xs">
                  Refresh After Enabling
                </Button>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {transcript && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2 text-sm text-muted-foreground">You said:</h3>
            <p className="text-foreground">{transcript}</p>
          </CardContent>
        </Card>
      )}

      {response && (
        <Card className={cn(voiceState === "error" && "border-red-200 bg-red-50", voiceState === "success" && "border-green-200 bg-green-50")}>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2 text-sm text-muted-foreground">Response:</h3>
            <p className="text-foreground">{response}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3 text-sm">Try saying:</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>"Order 2 butter naan"</p>
            <p>"Add paneer tikka masala"</p>
            <p>"Get mango lassi and samosa"</p>
            <p>"I want 3 garlic naan, no onion"</p>
            <p>"Remove butter chicken"</p>
            <p>"Delete 2 gulab jamun"</p>
          </div>
        </CardContent>
      </Card>

      {orders.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Current Order:</h3>
            <div className="space-y-2">
              {orders.map((order) => (
                <div key={order.id} className="flex justify-between items-center text-sm">
                  <div>
                    <span>
                      {order.quantity}x {order.item}
                    </span>
                    {order.modifications && <div className="text-xs text-muted-foreground mt-1">{order.modifications.join(", ")}</div>}
                  </div>
                  <span className="font-medium">₹{order.price * order.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 mt-3">
              <div className="flex justify-between items-center font-semibold">
                <span>Total:</span>
                <span>₹{orders.reduce((sum, order) => sum + order.price * order.quantity, 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {commandHistory.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3 text-sm">Recent Commands:</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {commandHistory.map((cmd, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  {cmd.success ? <CheckCircle2 className="w-3 h-3 text-green-600" /> : <AlertCircle className="w-3 h-3 text-red-600" />}
                  <span className="text-muted-foreground truncate">{cmd.command}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
