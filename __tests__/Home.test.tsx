import { Route_Customers } from '@/app/constants';
import Home from '@/app/page';
import { render } from '@testing-library/react';

test('renders Home component without crashing', () => {
  render(<Home />);
});

test('displays correct text for h1 element', () => {
  const { getByText } = render(<Home />);
  expect(getByText('My Cloudflare NextJs App')).toBeInTheDocument();
});

test('Link component has correct href attribute', () => {
  const { getByText } = render(<Home />);
  const linkElement = getByText('Customers');
  expect(linkElement.getAttribute('href')).toBe(Route_Customers);
});
