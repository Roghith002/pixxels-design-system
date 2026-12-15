import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus, ArrowRight, Bell, X, Clock, Buildings } from '@pixxels/icons';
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
} from '..';

const row = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { display: 'grid', gap: 24 } as const;
const photo = (n: number) => `https://i.pravatar.cc/96?img=${n}`;

const meta: Meta = { title: 'Components/Actions and status', parameters: { layout: 'padded' } };
export default meta;
type S = StoryObj;

export const Buttons: S = {
  render: () => (
    <div style={col}>
      {(['filled', 'tonal', 'outline', 'text'] as const).map((v) => (
        <div key={v} style={row}>
          {(['lg', 'md', 'sm'] as const).map((s) => (
            <Button key={s} variant={v} size={s} leftIcon={Plus}>
              {v} {s}
            </Button>
          ))}
          <Button variant={v} rightIcon={ArrowRight}>
            Next
          </Button>
          <Button variant={v} count={3}>
            Inbox
          </Button>
          <Button variant={v} disabled>
            Disabled
          </Button>
          <IconButton variant={v} icon={Bell} label="Notifications" />
        </div>
      ))}
    </div>
  ),
};

export const Badges: S = {
  render: () => (
    <div style={col}>
      <div style={row}>
        {(['neutral', 'info', 'warning', 'success', 'error'] as const).map((t) => (
          <Badge key={t} type={t} icon={Clock}>
            {t}
          </Badge>
        ))}
      </div>
      <div style={row}>
        <IndicatorBadge size="lg" count={25} />
        <IndicatorBadge size="md" count={8} />
        <IndicatorBadge size="sm" />
      </div>
    </div>
  ),
};

export const Avatars: S = {
  render: () => (
    <div style={col}>
      <div style={row}>
        {(['lg', 'md', 'sm'] as const).map((s) => (
          <span key={s} style={row}>
            <Avatar size={s} name="Ada Lovelace" />
            <Avatar size={s} />
            <Avatar size={s} icon={Buildings} aria-label="Company" />
            <Avatar size={s} src={photo(12)} name="Daniel Hayes" />
          </span>
        ))}
      </div>
      <LabelledAvatar src={photo(15)} name="Daniel Hayes" secondary="danielhayes@gmail.com" />
      <AvatarGroup>
        {[3, 5, 8, 11].map((n) => (
          <Avatar key={n} src={photo(n)} name={`Person ${n}`} />
        ))}
      </AvatarGroup>
    </div>
  ),
};

export const Chips: S = {
  render: () => (
    <div style={col}>
      {(['lg', 'sm'] as const).map((s) => (
        <div key={s} style={row}>
          <Chip size={s}>Label</Chip>
          <Chip size={s} leadingIcon={Clock}>
            With icon
          </Chip>
          <Chip size={s} leadingImage={photo(20)}>
            With image
          </Chip>
          <Chip size={s} onRemove={() => {}}>
            Removable
          </Chip>
          <Chip size={s} caret onClick={() => {}}>
            Menu
          </Chip>
          <Chip size={s} disabled>
            Disabled
          </Chip>
        </div>
      ))}
    </div>
  ),
};

export const Alerts: S = {
  render: () => (
    <div style={{ ...col, width: 600 }}>
      {(['tonal', 'filled'] as const).flatMap((type) =>
        (['neutral', 'success', 'warning', 'error', 'info'] as const).map((status) => (
          <Alert
            key={type + status}
            type={type}
            status={status}
            heading="Heading"
            onClose={() => {}}
            actions={
              <Button size="sm" variant={type === 'filled' ? 'outline' : 'filled'}>
                Action
              </Button>
            }
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Alert>
        )),
      )}
      <Alert iconPosition="top" status="info" heading="Icon on top">
        Lorem ipsum dolor sit amet.
      </Alert>
    </div>
  ),
};

export const BackgroundOverlay: S = {
  render: () => (
    <div
      style={{
        position: 'relative',
        width: 360,
        height: 200,
        background: 'var(--px-color-surface-container-lowest)',
        padding: 16,
      }}
    >
      Page content
      <Overlay position="absolute" />
      <span style={{ position: 'absolute', top: 12, right: 12 }}>
        <IconButton icon={X} label="Close" variant="tonal" size="sm" />
      </span>
    </div>
  ),
};
