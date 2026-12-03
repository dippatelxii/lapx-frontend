// Client-side regex validation (mirrors com.lapx.regex.DataValidator on the backend)
export const EMAIL_REGEX = /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/;
export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
export const SEARCH_QUERY_REGEX = /^[\w\s.\-+"]{1,100}$/;

export const isValidEmail = (v) => EMAIL_REGEX.test(v);
export const isValidPassword = (v) => PASSWORD_REGEX.test(v);
export const isValidQuery = (v) => SEARCH_QUERY_REGEX.test(v);
