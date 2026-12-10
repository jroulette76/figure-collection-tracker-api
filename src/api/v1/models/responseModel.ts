/**
 * Creates a standardized success response object.
 *
 * @param data - Response data.
 * @param message - Optional success message.
 * @returns Formatted success response.
 */
export const successResponse = (
    data: unknown,
    message?: string,
) => ({
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
});


/**
 * Creates a standardized error response object.
 *
 * @param message - Error message.
 * @param code - Error code.
 * @returns Formatted error response.
 */
export const errorResponse = (
    message: string,
    code: string,
) => ({
    success: false,
    error: {
        message,
        code,
    },
    timestamp: new Date().toISOString(),
});