import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import App from './App';

const recipe = {
  id: 1,
  name: 'Test Salad',
  ingredients: ['Tomatoes'],
  caloriesPerServing: 200,
  image: 'https://example.com/salad.jpg',
  tags: ['Salad'],
  prepTimeMinutes: 10,
  cookTimeMinutes: 5,
  difficulty: 'Easy',
  servings: 2
};

const respond = recipes => Promise.resolve({
  ok: true,
  json: () => Promise.resolve({ recipes })
});

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
});

test('loads recipes and displays ingredients and calories per serving', async () => {
  global.fetch.mockImplementation(() => respond([recipe]));
  const { findByText, getByText } = render(<App />);
  expect(await findByText('Test Salad')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith('https://dummyjson.com/recipes/search?q=salad');
  expect(getByText('200 kcal / serving')).toBeInTheDocument();
  expect(getByText('15 min · Easy')).toBeInTheDocument();
  expect(getByText('2 servings')).toBeInTheDocument();
  fireEvent.click(getByText('View ingredients'));
  expect(getByText('Tomatoes')).toBeVisible();
  fireEvent.click(getByText('Hide ingredients'));
  expect(getByText('Tomatoes')).not.toBeVisible();
});

test('searches and handles zero results', async () => {
  global.fetch.mockImplementationOnce(() => respond([recipe]))
    .mockImplementationOnce(() => respond([]));
  const { findByText, getByLabelText, getByText } = render(<App />);
  await findByText('Test Salad');
  fireEvent.change(getByLabelText('Search recipes'), { target: { value: 'no match' } });
  fireEvent.click(getByText('Search'));
  expect(await findByText('No recipes found. Try a different search.')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenLastCalledWith('https://dummyjson.com/recipes/search?q=no%20match');
});

test('shows an error when the API fails', async () => {
  global.fetch.mockRejectedValue(new Error('Network error'));
  const { findByRole } = render(<App />);
  expect(await findByRole('alert')).toHaveTextContent('Could not load recipes');
});
