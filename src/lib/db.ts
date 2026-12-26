import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

export async function withDatabaseFallback<T>(
  operation: () => Promise<T>,
  fallback: T,
  context: string,
): Promise<T> {
  if (!process.env.DATABASE_URL) {
    console.warn(`[db] ${context} omitida: DATABASE_URL no está configurada.`)
    return fallback
  }

  try {
    return await operation()
  } catch (error) {
    console.error(`[db] No se pudo completar ${context}.`, error)
    return fallback
  }
}

export type {
  Project,
  Technology,
  Post,
  ServiceRequest,
  Response,
  Quote,
  QuoteSplit,
  User,
  Account,
  Session,
  VerificationToken,
} from '@prisma/client'

export { ProjectStatus, RequestStatus, ResponseChannel, QuoteStatus } from '@prisma/client'
