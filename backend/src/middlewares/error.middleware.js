function getProviderError(error) {
    if (error?.error && typeof error.error === 'object') {
        return error.error;
    }

    const message = error?.message;
    if (typeof message !== 'string') {
        return {};
    }

    const jsonStart = message.indexOf('{');
    if (jsonStart === -1) {
        return {};
    }

    try {
        const parsed = JSON.parse(message.slice(jsonStart));
        return parsed?.error ?? parsed;
    } catch (parseError) {
        if (!(parseError instanceof SyntaxError)) {
            throw parseError;
        }
        return {};
    }
}

function errorMiddleware(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    const providerError = getProviderError(error);
    const reportedStatus = error.status ?? error.statusCode ?? providerError.code;
    const statusCode = Number(reportedStatus);
    const isServiceUnavailable = statusCode === 503
        || error.status === 'UNAVAILABLE'
        || providerError.status === 'UNAVAILABLE';
    const responseStatus = isServiceUnavailable
        ? 503
        : Number.isInteger(statusCode) && statusCode >= 400 && statusCode <= 599
            ? statusCode
            : 500;

    console.error('[API Error]', {
        method: req.method,
        path: req.originalUrl,
        status: responseStatus,
        code: providerError.status ?? error.code,
        message: error.message,
        stack: error.stack,
    });

    if (isServiceUnavailable) {
        res.set('Retry-After', '30');
        return res.status(503).json({
            message: 'The AI service is temporarily experiencing high demand. Please try again in a few minutes.',
        });
    }

    const message = responseStatus < 500
        ? error.message
        : 'An unexpected server error occurred.';
    return res.status(responseStatus).json({ message });
}

module.exports = errorMiddleware;
