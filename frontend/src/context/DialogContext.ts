// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react'

export interface IDialogContext {
  isProfileDialogOpen: boolean
  setIsProfileDialogOpen: (isOpen: boolean) => void
  isLoginDialogOpen: boolean
  setIsLoginDialogOpen: (isOpen: boolean) => void
  selectedCardId: number | undefined
  setSelectedCardId: (id: number | undefined) => void
  setFriendIdQrCode: (id: string | undefined) => void
}

export const DialogContext = createContext<IDialogContext>({
  isProfileDialogOpen: false,
  setIsProfileDialogOpen: () => {},
  isLoginDialogOpen: false,
  setIsLoginDialogOpen: () => {},
  selectedCardId: undefined,
  setSelectedCardId: () => {},
  setFriendIdQrCode: () => {},
})
