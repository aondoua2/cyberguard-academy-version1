// Builder.io Components for Class Connect Mobile App
// Copy these components into your Builder.io project

// Button Components
export const ButtonPrimary = ({ children, onClick, style, ...props }) => (
  <button
    onClick={onClick}
    style={{
      background: '#3B82F6',
      color: '#FFFFFF',
      borderRadius: '8px',
      padding: '12px 24px',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      width: '100%',
      ...style
    }}
    {...props}
  >
    {children}
  </button>
);

export const ButtonSecondary = ({ children, onClick, style, ...props }) => (
  <button
    onClick={onClick}
    style={{
      background: 'transparent',
      color: '#3B82F6',
      border: '2px solid #3B82F6',
      borderRadius: '8px',
      padding: '12px 24px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      ...style
    }}
    {...props}
  >
    {children}
  </button>
);

export const ButtonGhost = ({ children, onClick, style, ...props }) => (
  <button
    onClick={onClick}
    style={{
      background: 'transparent',
      color: '#6B7280',
      border: '1px solid #E5E7EB',
      borderRadius: '8px',
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      ...style
    }}
    {...props}
  >
    {children}
  </button>
);

// Input Components
export const InputText = ({ placeholder, value, onChange, style, ...props }) => (
  <input
    type="text"
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    style={{
      background: '#FFFFFF',
      border: '2px solid #E5E7EB',
      borderRadius: '8px',
      padding: '12px 16px',
      fontSize: '16px',
      color: '#374151',
      width: '100%',
      ...style
    }}
    {...props}
  />
);

export const DropdownSelect = ({ options, value, onChange, style, ...props }) => (
  <select
    value={value}
    onChange={onChange}
    style={{
      background: '#FFFFFF',
      border: '2px solid #E5E7EB',
      borderRadius: '8px',
      padding: '12px 16px',
      fontSize: '16px',
      color: '#374151',
      width: '100%',
      appearance: 'none',
      ...style
    }}
    {...props}
  >
    {options.map((option, index) => (
      <option key={index} value={option.value || option}>
        {option.label || option}
      </option>
    ))}
  </select>
);

// Card Components
export const CardDefault = ({ children, style, ...props }) => (
  <div
    style={{
      background: '#FFFFFF',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardProfile = ({ children, style, ...props }) => (
  <div
    style={{
      background: '#FFFFFF',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      textAlign: 'center',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardMatch = ({ name, class: className, avatar, onClick, style, ...props }) => (
  <div
    onClick={onClick}
    style={{
      background: '#FFFFFF',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
      ...style
    }}
    {...props}
  >
    <div
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: '#3B82F6',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        fontWeight: '600'
      }}
    >
      {avatar}
    </div>
    <div>
      <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
        {name}
      </div>
      <div style={{ fontSize: '14px', color: '#6B7280' }}>
        {className}
      </div>
    </div>
  </div>
);

// Avatar Components
export const Avatar = ({ size = 'medium', children, style, ...props }) => {
  const sizes = {
    small: { width: '32px', height: '32px', fontSize: '14px' },
    medium: { width: '48px', height: '48px', fontSize: '18px' },
    large: { width: '80px', height: '80px', fontSize: '32px' }
  };
  
  return (
    <div
      style={{
        ...sizes[size],
        borderRadius: '50%',
        background: '#3B82F6',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600',
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
};

// Toggle Switch Component
export const ToggleSwitch = ({ checked, onChange, style, ...props }) => (
  <div
    onClick={onChange}
    style={{
      width: '44px',
      height: '24px',
      background: checked ? '#3B82F6' : '#D1D5DB',
      borderRadius: '12px',
      position: 'relative',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      ...style
    }}
    {...props}
  >
    <div
      style={{
        width: '20px',
        height: '20px',
        background: '#FFFFFF',
        borderRadius: '50%',
        position: 'absolute',
        top: '2px',
        left: checked ? '22px' : '2px',
        transition: 'left 0.2s'
      }}
    />
  </div>
);

// Bottom Navigation Component
export const BottomNavigation = ({ activeTab, onTabChange, style, ...props }) => (
  <div
    style={{
      background: '#FFFFFF',
      borderTop: '1px solid #E5E7EB',
      padding: '12px 0',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      position: 'fixed',
      bottom: '0',
      left: '0',
      right: '0',
      zIndex: '50',
      ...style
    }}
    {...props}
  >
    {[
      { id: 'profile', icon: '👤', label: 'Profile' },
      { id: 'search', icon: '🔍', label: 'Search' },
      { id: 'chat', icon: '💬', label: 'Chat' },
      { id: 'groups', icon: '👥', label: 'Groups' }
    ].map(tab => (
      <button
        key={tab.id}
        onClick={() => onTabChange(tab.id)}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: activeTab === tab.id ? '#3B82F6' : '#6B7280',
          fontSize: '12px',
          fontWeight: '500'
        }}
      >
        <span style={{ fontSize: '20px' }}>{tab.icon}</span>
        <span>{tab.label}</span>
      </button>
    ))}
  </div>
);

// Screen Layout Components
export const ScreenContainer = ({ children, style, ...props }) => (
  <div
    style={{
      width: '375px',
      height: '812px',
      background: '#FFFFFF',
      position: 'relative',
      overflow: 'hidden',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

export const ScreenHeader = ({ title, subtitle, style, ...props }) => (
  <div
    style={{
      padding: '20px',
      borderBottom: '1px solid #E5E7EB',
      ...style
    }}
    {...props}
  >
    <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', margin: 0 }}>
      {title}
    </h1>
    {subtitle && (
      <p style={{ fontSize: '16px', color: '#6B7280', margin: '4px 0 0 0' }}>
        {subtitle}
      </p>
    )}
  </div>
);

export const ScreenContent = ({ children, style, ...props }) => (
  <div
    style={{
      padding: '20px',
      paddingBottom: '100px', // Space for bottom navigation
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

// Message Component for Chat
export const Message = ({ sender, message, time, isUser, avatar, style, ...props }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: '16px',
      ...style
    }}
    {...props}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px',
        maxWidth: '80%',
        flexDirection: isUser ? 'row-reverse' : 'row'
      }}
    >
      {!isUser && (
        <Avatar size="small">{avatar}</Avatar>
      )}
      <div>
        <div
          style={{
            background: isUser ? '#3B82F6' : '#F3F4F6',
            color: isUser ? '#FFFFFF' : '#374151',
            padding: '12px 16px',
            borderRadius: '16px',
            fontSize: '14px',
            lineHeight: '1.4'
          }}
        >
          {message}
        </div>
        <div
          style={{
            fontSize: '12px',
            color: '#9CA3AF',
            marginTop: '4px',
            textAlign: isUser ? 'right' : 'left'
          }}
        >
          {time}
        </div>
      </div>
      {isUser && (
        <Avatar size="small">{avatar}</Avatar>
      )}
    </div>
  </div>
);

// Settings Item Component
export const SettingsItem = ({ label, value, type = 'text', onChange, style, ...props }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 0',
      borderBottom: '1px solid #F3F4F6',
      ...style
    }}
    {...props}
  >
    <span style={{ fontSize: '16px', color: '#374151' }}>{label}</span>
    {type === 'toggle' ? (
      <ToggleSwitch checked={value} onChange={onChange} />
    ) : type === 'link' ? (
      <span style={{ fontSize: '16px', color: '#3B82F6', cursor: 'pointer' }}>
        {value}
      </span>
    ) : (
      <span style={{ fontSize: '16px', color: '#6B7280' }}>{value}</span>
    )}
  </div>
);

// Group Card Component
export const GroupCard = ({ name, members, icon, onClick, style, ...props }) => (
  <div
    onClick={onClick}
    style={{
      background: '#FFFFFF',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
      marginBottom: '12px',
      ...style
    }}
    {...props}
  >
    <div style={{ fontSize: '24px' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
        {name}
      </div>
      <div style={{ fontSize: '14px', color: '#6B7280' }}>
        {members}
      </div>
    </div>
  </div>
);

// Session Card Component
export const SessionCard = ({ title, date, time, icon, onClick, style, ...props }) => (
  <div
    onClick={onClick}
    style={{
      background: '#FFFFFF',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
      marginBottom: '12px',
      ...style
    }}
    {...props}
  >
    <div style={{ fontSize: '24px' }}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
        {title}
      </div>
      <div style={{ fontSize: '14px', color: '#6B7280' }}>
        {date} • {time}
      </div>
    </div>
  </div>
);

