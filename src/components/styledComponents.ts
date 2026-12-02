// src/components/styledComponents.ts
import { styled } from '@/theme';

export const NavContainer = styled('nav', {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  zIndex: 40,
  transition: 'all 0.5s',
  variants: {
    scrolled: {
      true: {
        backgroundColor: 'rgba(15,10,6,0.97)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        borderBottom: '1px solid rgba(201,168,76,0.2)',
      },
      false: {
        backgroundColor: 'rgba(15,10,6,0.9)',
        backdropFilter: 'blur(4px)',
        borderBottom: '1px solid rgba(201,168,76,0.1)',
      }
    }
  }
});

export const HeaderRow = styled('div', {
  height: '68px',
  padding: '0 1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  '@bp2': { padding: '0 2.5rem' }
});

export const MobileMenuButton = styled('button', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2.5rem',
  height: '2.5rem',
  borderRadius: '9999px',
  border: '1px solid rgba(201,168,76,0.3)',
  color: '#E8C97A',
  backgroundColor: 'transparent',
  transition: 'all 0.3s',
  '&:hover': { borderColor: '#C9A84C', backgroundColor: 'rgba(201,168,76,0.1)' },
  '@bp2': { display: 'none' }
});

export const LogoLink = styled('a', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textDecoration: 'none',
  '&:hover .logoTitle': { color: '#C9A84C' }
});

export const LogoTitle = styled('div', {
  fontFamily: '$serif',
  color: '#F3EAD8',
  fontSize: '1.25rem',
  fontWeight: 'bold',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  transition: 'color 0.3s'
});

export const LogoSubtitle = styled('div', {
  display: 'none',
  '@bp1': { display: 'block' },
  fontSize: '0.5625rem',
  letterSpacing: '0.4em',
  color: '#C9A84C',
  textTransform: 'uppercase',
  marginTop: '0.125rem',
  fontFamily: '$sans',
  fontWeight: '500'
});

export const ActionGroup = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$sm',
  color: '#E8C97A'
});

export const WhatsAppButton = styled('a', {
  display: 'none',
  '@bp2': { display: 'flex' },
  alignItems: 'center',
  gap: '$xs',
  backgroundColor: '#C9A84C',
  color: '#0F0A06',
  padding: '0.625rem 1.25rem',
  borderRadius: '9999px',
  fontSize: '0.75rem',
  fontFamily: '$sans',
  fontWeight: '600',
  textTransform: 'uppercase',
  transition: 'all 0.3s',
  textDecoration: 'none',
  '&:hover': { backgroundColor: '#E8C97A', color: '#0F0A06', boxShadow: '0 0 8px rgba(201,168,76,0.3)', transform: 'translateY(-0.125rem)' }
});

export const IconLink = styled('a', {
  position: 'relative',
  padding: '$xs',
  color: 'inherit',
  textDecoration: 'none',
  '&:hover': { color: '#C9A84C' }
});

export const Badge = styled('span', {
  position: 'absolute',
  top: '-0.125rem',
  right: '-0.125rem',
  backgroundColor: '#C9A84C',
  color: '#0F0A06',
  fontSize: '0.5625rem',
  fontWeight: 'bold',
  width: '1.125rem',
  height: '1.125rem',
  minWidth: '1.125rem',
  minHeight: '1.125rem',
  borderRadius: '9999px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});
