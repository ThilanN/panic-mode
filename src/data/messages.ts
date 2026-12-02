import type { MessageCategory, PanicLevel, Personality } from '../types'

export interface PanicMessage {
  level: PanicLevel | 'any'
  category: MessageCategory
  personality: Personality
  text: string
}

export const MESSAGES: PanicMessage[] = [
  // CALM — honesty
  { level: 'CALM', category: 'honesty', personality: 'all', text: 'You have time. That is not permission to waste it.' },
  { level: 'CALM', category: 'honesty', personality: 'clinical', text: 'Deadline distance is comfortable. Risk is complacency.' },
  { level: 'CALM', category: 'honesty', personality: 'brutal', text: 'The clock is yawning. Do not mistake boredom for safety.' },
  // CALM — humour
  { level: 'CALM', category: 'humour', personality: 'sarcastic', text: 'Plenty of runway. Famous last words, every semester.' },
  { level: 'CALM', category: 'humour', personality: 'all', text: 'Your deadline is on vacation. You are not.' },
  // CONCERNED
  { level: 'CONCERNED', category: 'honesty', personality: 'all', text: 'The window is shrinking. Pretending you did not notice helps nobody.' },
  { level: 'CONCERNED', category: 'pressure', personality: 'brutal', text: 'Start now or negotiate with your future self. Spoiler: they hate you.' },
  { level: 'CONCERNED', category: 'humour', personality: 'sarcastic', text: 'Still “fine.” The task disagrees.' },
  // WARNING
  { level: 'WARNING', category: 'honesty', personality: 'clinical', text: 'Hours remaining are statistically insufficient for your usual pace.' },
  { level: 'WARNING', category: 'pressure', personality: 'all', text: 'This is the part where denial stops working.' },
  { level: 'WARNING', category: 'humour', personality: 'all', text: 'Motivation called. It said it is not coming.' },
  // PANIC
  { level: 'PANIC', category: 'honesty', personality: 'brutal', text: 'You are in the danger zone. Movement beats perfection.' },
  { level: 'PANIC', category: 'pressure', personality: 'all', text: 'Every minute you scroll is a minute you cannot buy back.' },
  { level: 'PANIC', category: 'humour', personality: 'sarcastic', text: 'Adrenaline is not a project plan, but here we are.' },
  // DOOMSDAY
  { level: 'DOOMSDAY', category: 'honesty', personality: 'all', text: 'Minutes left. Submit something real. Polish is a luxury you forfeited.' },
  { level: 'DOOMSDAY', category: 'pressure', personality: 'brutal', text: 'This is it. Type. Click. Breathe later.' },
  { level: 'DOOMSDAY', category: 'humour', personality: 'all', text: 'Welcome to the final boss: yourself, three hours ago.' },
  // OVERDUE
  { level: 'OVERDUE', category: 'honesty', personality: 'all', text: 'The deadline passed. Damage control mode.' },
  { level: 'OVERDUE', category: 'pressure', personality: 'brutal', text: 'Late is a fact. Excuses are optional. Finishing is not.' },
  { level: 'OVERDUE', category: 'humour', personality: 'sarcastic', text: 'Congratulations on inventing a new timezone: Too Late.' },
  // COMPLETED
  { level: 'COMPLETED', category: 'honesty', personality: 'all', text: 'Done. File it before you talk yourself out of it.' },
  { level: 'COMPLETED', category: 'humour', personality: 'all', text: 'You survived. Do not sign up for this again. You will anyway.' },
]

export function hashSeed(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}
