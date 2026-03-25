import { accounts, transactions, team, contacts } from '../data/apiData';

const simulateDelay = (data) => new Promise((resolve) => setTimeout(() => resolve(data), 220));

export const getAccounts = () => simulateDelay(accounts);
export const getTransactions = () => simulateDelay(transactions);
export const getTeam = () => simulateDelay(team);
export const getContactInfo = () => simulateDelay(contacts);
