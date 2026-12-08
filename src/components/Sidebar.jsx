import React from 'react';
import { useNavigate } from 'react-router-dom';

export const STEPS = [
  { id: 1, label: 'Event',    path: '/#events' },
  { id: 2, label: 'Services', path: '/services' },
  { id: 3, label: 'Features', path: '/features' },
  { id: 4, label: 'Package',  path: '/deliverables-and-packages' },
  { id: 5, label: 'Estimate', path: '/estimation' },
  { id: 6, label: 'Details',  path: '/customer-details' },
  { id: 7, label: 'Summary',  path: '/requirements' },
];

export default function Sidebar({ currentPath, sticky = false }) {
  const navigate = useNavigate();
  const currentId = STEPS.find(s => s.path === currentPath)?.id || 1;

  return (
    <aside style={{
      width: 220,
      ...(sticky
        ? { height: '100vh', position: 'sticky', top: 0, alignSelf: 'flex-start', flexShrink: 0 }
        : { minHeight: '100vh', position: 'fixed', top: 0, left: 0 }),
      background: '#FFFFFF',
      borderRight: '1px solid #E5E7EB',
      display: 'flex',
      flexDirection: 'column',
      padding: '32px 0',
      zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 20px', marginBottom: 36 }}>
        <span style={{
          width: 32, height: 32, borderRadius: '50%', background: '#F9FAFB',
          border: '1px solid #E5E7EB', display: 'inline-flex', alignItems: 'center',
          justifyContent: 'center', color: '#B88846',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>photo_camera</span>
        </span>
        <span style={{ fontFamily: '"Great Vibes", cursive', fontSize: 24, color: '#111827', lineHeight: 1 }}>
          Memories 9
        </span>
      </div>

      <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, padding: '0 12px' }}>
        {STEPS.map((step, i) => {
          const isActive    = step.id === currentId;
          const isCompleted = step.id < currentId;
          return (
            <React.Fragment key={step.id}>
              <li
                onClick={() => step.id <= currentId && navigate(step.path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 12px', borderRadius: 8,
                  cursor: step.id <= currentId ? 'pointer' : 'default',
                  background: isActive ? '#F3F4F6' : 'transparent',
                  transition: 'background 180ms ease',
                }}
                onMouseEnter={e => { if (!isActive && step.id <= currentId) e.currentTarget.style.background = '#F9FAFB'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                <span style={{
                  width: 32, height: 32, borderRadius: '50%',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontFamily: 'Poppins, sans-serif', fontWeight: 600, flexShrink: 0,
                  border: isActive || isCompleted ? '2px solid #B88846' : '1.5px solid #E5E7EB',
                  background: isActive || isCompleted ? '#B88846' : '#FFFFFF',
                  color: isActive || isCompleted ? '#FFFFFF' : '#6B7280',
                  transition: 'all 180ms ease',
                }}>
                  {isCompleted
                    ? <span className="material-symbols-outlined" style={{ fontSize: 15 }}>check</span>
                    : step.id}
                </span>
                <span style={{
                  fontFamily: 'Poppins, sans-serif', fontSize: 13,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#111827' : isCompleted ? '#374151' : '#6B7280',
                }}>
                  {step.label}
                </span>
              </li>
              {i < STEPS.length - 1 && (
                <li style={{
                  width: 1.5, height: 16,
                  background: step.id < currentId ? '#B88846' : '#E5E7EB',
                  marginLeft: 31, flexShrink: 0,
                }} />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </aside>
  );
}
