/**
 * Summary — Route shim that exposes the Login feature screen at /login.
 *
 * Layer: app
 * Responsibilities:
 * - Keep route-level code thin; defer to feature module.
 *
 * Inputs:
 * - LoginScreen from features/auth.
 * Outputs:
 * - The login UI screen.
 * Throws:
 * - None.
 * Notes:
 * - Navigation out of this screen is driven by AuthProvider on session changes.
 */
import { LoginScreen } from '@/features/auth/routes/Login';
export default LoginScreen;
