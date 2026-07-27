import { ROLE_HOME, ROLES } from './constants';

export function normalizeRole(role = '') {
  const value = String(role).replace(/^ROLE_/i, '').trim().toUpperCase();
  return Object.values(ROLES).includes(value) ? value : value;
}

export function getPrimaryRole(roles = []) {
  const normalized = roles.map(normalizeRole);
  return [ROLES.ADMIN, ROLES.TEACHER, ROLES.STUDENT].find((role) => normalized.includes(role)) || null;
}

export function getRoleHome(roles = []) {
  return ROLE_HOME[getPrimaryRole(roles)] || '/unauthorized';
}

export function hasAnyRole(user, allowedRoles = []) {
  if (!allowedRoles.length) return true;
  const userRoles = (user?.roles || []).map(normalizeRole);
  return allowedRoles.map(normalizeRole).some((role) => userRoles.includes(role));
}
