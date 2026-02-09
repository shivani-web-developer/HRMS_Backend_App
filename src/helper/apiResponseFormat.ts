export const apiResponse = (statusCode: number, message: string, data?: any) => ({
  statusCode,
  message,
  data,
});
