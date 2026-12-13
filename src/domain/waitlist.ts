/**
 * Waitlist domain types: the contract between the waitlist logic and whatever stores entries.
 * Both the feature (logic) and the data layer (storage) depend on this file, not on each other.
 */
export type NewWaitlistEntry = {
  email: string;
  isStudent: boolean;
  source: string;
};

export type InsertResult = 'created' | 'duplicate';

export interface WaitlistRepository {
  insert(entry: NewWaitlistEntry): Promise<InsertResult>;
}
