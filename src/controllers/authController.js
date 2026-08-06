import * as AuthService from '../services/authService.js';
import { success, error } from '../utils/response.js';

export const register = async (req, res, next) => {
  try {
    const data = await AuthService.register(req.body);
    return success(res, 'Registered successfully', { user: data });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { accessToken, refreshToken, user } = await AuthService.login(req.body, req);
    // set httpOnly cookie for refresh
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: 'lax',
    });
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      maxAge: 15 * 60 * 1000,
      sameSite: 'lax',
    });
    return success(res, 'Logged in', { user });
  } catch (err) {
    next(err);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { accessToken, refreshToken } = await AuthService.refresh(req.cookies.refreshToken);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: 'lax',
    });
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      maxAge: 15 * 60 * 1000,
      sameSite: 'lax',
    });
    return success(res, 'Token refreshed', {});
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    await AuthService.logout(req.cookies.refreshToken);
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');
    return success(res, 'Logged out', {});
  } catch (err) {
    next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    return success(res, 'User profile', { user: req.user });
  } catch (err) {
    next(err);
  }
};
