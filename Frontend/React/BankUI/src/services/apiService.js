
const API_BASE_URL = 'http://localhost:3001/api';

export const getAccounts = async () => {
	const response = await fetch(`${API_BASE_URL}/accounts`);
	if (!response.ok) {
		throw new Error('Failed to fetch accounts');
	}
	return response.json();
};

export const getTransactions = async () => {
	const response = await fetch(`${API_BASE_URL}/transactions`);
	if (!response.ok) {
		throw new Error('Failed to fetch transactions');
	}
	return response.json();
};

// Team and contacts remain local for now
import { team, contacts } from '../data/apiData';
export const getTeam = () => Promise.resolve(team);
export const getContactInfo = () => Promise.resolve(contacts);
