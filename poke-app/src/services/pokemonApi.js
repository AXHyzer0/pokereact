const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (limit = 20, offset = 0) => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Error fetching Pokemon list');
  return res.json();
};

export const fetchPokemonByName = async (name) => {
  const res = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);
  if (!res.ok) throw new Error('Pokemon not found');
  return res.json();
};

export const fetchPokemonDetails = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching Pokemon details');
  return res.json();
};

export const fetchPokemonSpecies = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching species data');
  return res.json();
};

export const fetchEvolutionChain = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching evolution chain');
  return res.json();
};

export const fetchMoveDetails = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching move details');
  return res.json();
};

export const fetchItemList = async (limit = 20, offset = 0) => {
  const res = await fetch(`${BASE_URL}/item?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Error fetching item list');
  return res.json();
};

export const fetchItemByName = async (name) => {
  const res = await fetch(`${BASE_URL}/item/${name.toLowerCase()}`);
  if (!res.ok) throw new Error('Item not found');
  return res.json();
};

export const fetchItemDetails = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching item details');
  return res.json();
};

export const fetchMoveList = async (limit = 20, offset = 0) => {
  const res = await fetch(`${BASE_URL}/move?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Error fetching move list');
  return res.json();
};

export const fetchMoveByName = async (name) => {
  const res = await fetch(`${BASE_URL}/move/${name.toLowerCase()}`);
  if (!res.ok) throw new Error('Move not found');
  return res.json();
};

export const fetchPokemonByType = async (type) => {
  const res = await fetch(`${BASE_URL}/type/${type}`);
  if (!res.ok) throw new Error('Error fetching type data');
  const data = await res.json();
  return data.pokemon.map((p) => p.pokemon.name);
};

export const fetchPokemonByGeneration = async (gen) => {
  const res = await fetch(`${BASE_URL}/generation/${gen}`);
  if (!res.ok) throw new Error('Error fetching generation data');
  const data = await res.json();
  return data.pokemon_species.map((p) => p.name);
};

export const TYPE_COLORS = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};
