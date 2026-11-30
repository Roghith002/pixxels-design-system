import { render, screen, fireEvent } from '@testing-library/react';
import axe from 'axe-core';
import { Plus, Buildings } from '@pixxels/icons';
import {
  Button,
  IconButton,
  Badge,
  IndicatorBadge,
  Avatar,
  LabelledAvatar,
  AvatarGroup,
  Chip,
  Alert,
  Overlay,
} from '../src';

const check = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations;

describe('Button', () => {
  it('is a real button that does not submit forms by default', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
  });
  it('calls onClick, and not when disabled', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button onClick={onClick} disabled>
        Go
      </Button>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  it('shows the count after the label', () => {
    render(
      <Button count={3} leftIcon={Plus}>
        Inbox
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveTextContent('Inbox3');
  });
  it('IconButton is named by its label', async () => {
    const { container } = render(<IconButton icon={Plus} label="Add" />);
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
  });
});

describe('Badge', () => {
  it('renders text for every status', () => {
    for (const t of ['neutral', 'info', 'warning', 'success', 'error'] as const) {
      const { unmount } = render(<Badge type={t}>{t}</Badge>);
      expect(screen.getByText(t)).toBeInTheDocument();
      unmount();
    }
  });
  it('IndicatorBadge shows a number, but the small size is a plain dot', () => {
    const { rerender, container } = render(<IndicatorBadge size="md" count={8} />);
    expect(container).toHaveTextContent('8');
    rerender(<IndicatorBadge size="sm" count={8} />);
    expect(container).toHaveTextContent('');
  });
});

describe('Avatar', () => {
  it('shows a photo with alt text', () => {
    render(<Avatar src="/a.jpg" name="Ada Lovelace" />);
    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toHaveAttribute('src', '/a.jpg');
  });
  it('makes initials from the name', () => {
    render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByText('AL')).toBeInTheDocument();
  });
  it('falls back to a person icon', () => {
    const { container } = render(<Avatar />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
  it('shows a chosen icon when there is no photo or initials', () => {
    const { container } = render(<Avatar icon={Buildings} aria-label="Company" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
  it('labelled avatar and group pass accessibility checks', async () => {
    const { container } = render(
      <div>
        <LabelledAvatar name="Daniel Hayes" secondary="daniel@example.com" />
        <AvatarGroup>
          <Avatar name="A B" />
          <Avatar name="C D" />
        </AvatarGroup>
      </div>,
    );
    expect(await check(container)).toEqual([]);
  });
});

describe('Chip', () => {
  it('is a button only when it has onClick', () => {
    const { rerender } = render(<Chip>Tag</Chip>);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<Chip onClick={() => {}}>Tag</Chip>);
    expect(screen.getByRole('button', { name: 'Tag' })).toBeInTheDocument();
  });
  it('close icon calls onRemove', () => {
    const onRemove = vi.fn();
    render(<Chip onRemove={onRemove}>Tag</Chip>);
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onRemove).toHaveBeenCalled();
  });
});

describe('Alert', () => {
  it('uses role alert for errors and warnings, status otherwise', () => {
    const { rerender } = render(<Alert status="error">Oops</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    rerender(<Alert status="success">Saved</Alert>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
  it('renders heading, message, actions and a working close', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Alert status="info" heading="Heads up" actions={<button>Undo</button>} onClose={onClose}>
        Something changed
      </Alert>,
    );
    expect(screen.getByText('Heads up')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
    expect(await check(container)).toEqual([]);
  });
  it('works in both icon positions and both types', () => {
    for (const iconPosition of ['left', 'top'] as const)
      for (const type of ['tonal', 'filled'] as const) {
        const { unmount } = render(
          <Alert iconPosition={iconPosition} type={type}>
            Hello
          </Alert>,
        );
        expect(screen.getByText('Hello')).toBeInTheDocument();
        unmount();
      }
  });
});

describe('Overlay', () => {
  it('is hidden from screen readers and takes clicks', () => {
    const onClick = vi.fn();
    const { container } = render(<Overlay onClick={onClick} />);
    fireEvent.click(container.firstElementChild!);
    expect(onClick).toHaveBeenCalled();
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
