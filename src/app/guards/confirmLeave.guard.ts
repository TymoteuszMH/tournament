import { CanDeactivateFn } from '@angular/router';
import { CanLeave } from '../interfaces/CanLeave';

/**
 * Potwierdzenie zmienienia podstrony
 * @param component komponent z którego przechodzimy
 * @returns {boolean} decyzje użytkownika
 */
export const confirmLeaveGuard: CanDeactivateFn<CanLeave> = (
  component
) => {
  return component.canLeave();
};
