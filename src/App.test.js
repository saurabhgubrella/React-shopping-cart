import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import shoppingReducer from './Components/redux/ShoppingSlice';

function renderApp() {
  const store = configureStore({
    reducer: {
      shopping: shoppingReducer,
    },
  });

  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

test('adds products, changes quantity and updates the total', () => {
  renderApp();

  fireEvent.click(screen.getByRole('button', { name: /add everyday backpack to cart/i }));
  fireEvent.click(screen.getByRole('button', { name: /add everyday backpack to cart/i }));

  expect(screen.getAllByText('₹2,998')).toHaveLength(2);
  expect(screen.getByText('2', { selector: '.quantity-control span' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /decrease everyday backpack quantity/i }));
  expect(screen.getAllByText('₹1,499')).toHaveLength(4);

  fireEvent.click(screen.getByRole('button', { name: /increase everyday backpack quantity/i }));
  fireEvent.click(screen.getByRole('button', { name: /add ceramic coffee mug to cart/i }));
  expect(screen.getByText('₹3,597')).toBeInTheDocument();
});

test('removes products from the cart', () => {
  renderApp();

  fireEvent.click(screen.getByRole('button', { name: /add ceramic coffee mug to cart/i }));
  fireEvent.click(screen.getByRole('button', { name: /remove ceramic coffee mug from cart/i }));

  expect(screen.getByText('Your cart is waiting')).toBeInTheDocument();
  expect(screen.getByText('0', { selector: '.cart-count' })).toBeInTheDocument();
});
