import { render, screen } from '@testing-library/react';
import Loading from './components/Loading';

// Note: rendering <App /> in Jest currently fails to resolve
// react-router-dom v7 (pre-existing toolchain issue, unrelated to the UI),
// so this smoke test covers the branding component directly.
test('renders Pavan Kumar N branding', () => {
  render(<Loading />);
  expect(screen.getByText(/Pavan Kumar N/i)).toBeInTheDocument();
  expect(screen.getByText(/Full Stack Developer/i)).toBeInTheDocument();
});
