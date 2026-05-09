const sendResponse = (res, statusCode, success, message, data = null) => {
  const response = { success, message };
  if (data !== null) response.data = data;
  return res.status(statusCode).json(response);
};
export const successResponse = (res, message, data, statusCode = 200) => sendResponse(res, statusCode, true, message, data);
export const errorResponse = (res, message, statusCode = 400) => sendResponse(res, statusCode, false, message);
