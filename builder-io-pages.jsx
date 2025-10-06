// Builder.io Page Templates for Class Connect Mobile App
// Use these as templates in your Builder.io project

import React, { useState } from 'react';
import {
  ButtonPrimary,
  ButtonSecondary,
  ButtonGhost,
  InputText,
  DropdownSelect,
  CardDefault,
  CardProfile,
  CardMatch,
  Avatar,
  ToggleSwitch,
  BottomNavigation,
  ScreenContainer,
  ScreenHeader,
  ScreenContent,
  Message,
  SettingsItem,
  GroupCard,
  SessionCard
} from './builder-io-components';

// Onboarding Screen
export const OnboardingScreen = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState('profile');

  const steps = [
    {
      number: 1,
      title: "Upload your schedule",
      description: "Add your class schedule",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <ButtonSecondary>Upload Schedule Manually</ButtonSecondary>
          <ButtonSecondary>Sync External Schedule</ButtonSecondary>
        </div>
      )
    },
    {
      number: 2,
      title: "Study Group Goals",
      description: "What do you want to achieve?",
      content: (
        <DropdownSelect
          options={[
            'Get a good grade',
            'Find social connections',
            'Learn the material better',
            'Have resources to ask questions',
            'Test prep'
          ]}
          placeholder="Select your goals"
        />
      )
    },
    {
      number: 3,
      title: "Average Grade",
      description: "Your academic performance",
      content: (
        <DropdownSelect
          options={['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-']}
          placeholder="Select your average grade"
        />
      )
    }
  ];

  return (
    <ScreenContainer>
      <ScreenContent>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '32px' }}>
            Let's get you started
          </h1>
          
          {steps.map((step, index) => (
            <div key={index} style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: currentStep >= step.number ? '#3B82F6' : '#E5E7EB',
                    color: currentStep >= step.number ? '#FFFFFF' : '#9CA3AF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: '600',
                    marginRight: '12px'
                  }}
                >
                  {step.number}
                </div>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#6B7280', margin: 0 }}>
                    {step.description}
                  </p>
                </div>
              </div>
              {currentStep === step.number && step.content}
            </div>
          ))}
        </div>
      </ScreenContent>
      
      <div style={{ position: 'fixed', bottom: '100px', left: '20px', right: '20px' }}>
        <ButtonPrimary onClick={() => setCurrentStep(currentStep + 1)}>
          Continue
        </ButtonPrimary>
      </div>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Welcome Screen
export const WelcomeScreen = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <ScreenContainer>
      <ScreenContent>
        <div style={{ textAlign: 'center', paddingTop: '60px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '40px' }}>
            Class Connect
          </h1>
          
          <div
            style={{
              width: '280px',
              height: '200px',
              background: '#EFF6FF',
              borderRadius: '16px',
              margin: '0 auto 40px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px'
            }}
          >
            👥📚
          </div>
          
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
            Connect with classmates, study smarter
          </h2>
          
          <p style={{ fontSize: '16px', color: '#6B7280', lineHeight: '1.5', marginBottom: '40px' }}>
            Find study partners, join groups, and achieve your academic goals together.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <ButtonPrimary>Sign Up</ButtonPrimary>
            <ButtonSecondary>Log In</ButtonSecondary>
          </div>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Potential Matches Screen
export const MatchesScreen = () => {
  const [activeTab, setActiveTab] = useState('search');

  const matches = [
    { name: 'Bryan Carter', class: 'Physics 101', avatar: 'BC' },
    { name: 'Caitlin Lee', class: 'Physics 101', avatar: 'CL' },
    { name: 'Marcus Johnson', class: 'Physics 101', avatar: 'MJ' },
    { name: 'Sarah Wilson', class: 'Physics 101', avatar: 'SW' }
  ];

  return (
    <ScreenContainer>
      <ScreenHeader title="Potential Matches" />
      <ScreenContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {matches.map((match, index) => (
            <CardMatch
              key={index}
              name={match.name}
              class={match.class}
              avatar={match.avatar}
            />
          ))}
        </div>
        
        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <ButtonPrimary>Continue</ButtonPrimary>
          <ButtonSecondary>Browse All Matches</ButtonSecondary>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Create Study Group Screen
export const CreateGroupScreen = () => {
  const [activeTab, setActiveTab] = useState('groups');
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);

  const suggestedMembers = [
    { name: 'Dr. Ethan Gonzalez', avatar: 'EG', role: 'Professor' },
    { name: 'Olivia Davis', avatar: 'OD', role: 'Student' },
    { name: 'Alex Chen', avatar: 'AC', role: 'Student' }
  ];

  return (
    <ScreenContainer>
      <ScreenHeader title="Create Study Group" />
      <ScreenContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '600', color: '#374151' }}>
              Group Name
            </label>
            <InputText
              placeholder="Enter group name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '600', color: '#374151' }}>
              Add Members
            </label>
            <InputText placeholder="Search for members" />
            <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {suggestedMembers.map((member, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    background: '#F9FAFB',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  <Avatar size="small">{member.avatar}</Avatar>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      {member.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '600', color: '#374151' }}>
              Study Schedule
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <InputText placeholder="Select date" />
              <InputText placeholder="Select time" />
              <InputText placeholder="What will you study?" />
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '32px' }}>
          <ButtonPrimary>Create Group</ButtonPrimary>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// My Groups Screen
export const MyGroupsScreen = () => {
  const [activeTab, setActiveTab] = useState('groups');

  const activeGroups = [
    { name: 'Calculus 101', members: '4 members', icon: '📚' },
    { name: 'Physics 202', members: '6 members', icon: '🔬' },
    { name: 'English 101', members: '3 members', icon: '📖' }
  ];

  const upcomingSessions = [
    { title: 'Quiz 1 Review', date: 'Mon, Jan 15', time: '2:00 PM', icon: '📝' },
    { title: 'Lab Report Discussion', date: 'Wed, Jan 17', time: '3:30 PM', icon: '🧪' },
    { title: 'Essay Workshop', date: 'Fri, Jan 19', time: '1:00 PM', icon: '✍️' }
  ];

  return (
    <ScreenContainer>
      <ScreenHeader title="My Groups" />
      <ScreenContent>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
            Active Groups
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeGroups.map((group, index) => (
              <GroupCard
                key={index}
                name={group.name}
                members={group.members}
                icon={group.icon}
              />
            ))}
          </div>
        </div>
        
        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
            Upcoming Sessions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {upcomingSessions.map((session, index) => (
              <SessionCard
                key={index}
                title={session.title}
                date={session.date}
                time={session.time}
                icon={session.icon}
              />
            ))}
          </div>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Chat Screen
export const ChatScreen = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [message, setMessage] = useState('');

  const messages = [
    { sender: 'Sarah', message: 'Hey everyone! Ready for the quiz tomorrow?', time: '2:30 PM', isUser: false, avatar: 'S' },
    { sender: 'You', message: 'Yes! I\'ve been reviewing the formulas', time: '2:32 PM', isUser: true, avatar: 'Y' },
    { sender: 'Mike', message: 'Same here. Should we meet at the library?', time: '2:35 PM', isUser: false, avatar: 'M' },
    { sender: 'You', message: 'Sounds good! 3 PM work for everyone?', time: '2:36 PM', isUser: true, avatar: 'Y' }
  ];

  return (
    <ScreenContainer>
      <ScreenHeader title="Study Group" subtitle="Members 4" />
      <ScreenContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, index) => (
            <Message
              key={index}
              sender={msg.sender}
              message={msg.message}
              time={msg.time}
              isUser={msg.isUser}
              avatar={msg.avatar}
            />
          ))}
        </div>
      </ScreenContent>
      
      <div style={{ position: 'fixed', bottom: '80px', left: '16px', right: '16px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <InputText
            placeholder="Send a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ flex: 1 }}
          />
          <ButtonPrimary style={{ width: 'auto', padding: '12px 16px' }}>
            Send
          </ButtonPrimary>
        </div>
      </div>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Settings Screen
export const SettingsScreen = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    newMessages: true,
    scheduleChanges: false
  });
  const [privacy, setPrivacy] = useState({
    privateProfile: false
  });

  return (
    <ScreenContainer>
      <ScreenHeader title="Settings" />
      <ScreenContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Account Information
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <SettingsItem label="Name" value="Jennifer Smith" />
              <SettingsItem label="Email" value="jennifer@university.edu" />
              <SettingsItem label="Password" value="Change password" type="link" />
            </div>
          </div>
          
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Notifications
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <SettingsItem
                label="New Messages"
                value={notifications.newMessages}
                type="toggle"
                onChange={() => setNotifications({...notifications, newMessages: !notifications.newMessages})}
              />
              <SettingsItem
                label="Schedule Changes"
                value={notifications.scheduleChanges}
                type="toggle"
                onChange={() => setNotifications({...notifications, scheduleChanges: !notifications.scheduleChanges})}
              />
            </div>
          </div>
          
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Privacy
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <SettingsItem
                label="Private Profile"
                value={privacy.privateProfile}
                type="toggle"
                onChange={() => setPrivacy({...privacy, privateProfile: !privacy.privateProfile})}
              />
            </div>
          </div>
          
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              App Preferences
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <SettingsItem label="Theme" value="Light" />
              <SettingsItem label="Language" value="English" />
            </div>
          </div>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

// Profile Screen
export const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const classes = ['Calculus 101', 'Physics 202', 'English 101'];
  const studyGoals = 'Improve my grades and understand complex concepts better through group study sessions.';
  const availability = 'Mon, Wed, Fri, 2 PM - 5 PM';

  return (
    <ScreenContainer>
      <ScreenHeader title="Profile" />
      <ScreenContent>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Avatar size="large" style={{ margin: '0 auto 16px auto' }}>JS</Avatar>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
            Jennifer Smith
          </h2>
          <p style={{ fontSize: '16px', color: '#6B7280', margin: 0 }}>
            Student
          </p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Classes
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {classes.map((className, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px 16px',
                    background: '#F9FAFB',
                    borderRadius: '8px',
                    fontSize: '16px',
                    color: '#374151'
                  }}
                >
                  {className}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Study Goals
            </h3>
            <p style={{ fontSize: '16px', color: '#6B7280', lineHeight: '1.5', margin: 0 }}>
              {studyGoals}
            </p>
          </div>
          
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
              Availability
            </h3>
            <p style={{ fontSize: '16px', color: '#6B7280', margin: 0 }}>
              {availability}
            </p>
          </div>
        </div>
      </ScreenContent>
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </ScreenContainer>
  );
};

