function ApiStatus({ loading, error, onRetry }) {
    if (loading) {
        return (
            <div className="api-loading" role="status">
                <div className="api-spinner"></div>
                <p>Loading data from server...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="api-error" role="alert">
                <h3>Unable to complete request</h3>
                <p>{error}</p>

                {onRetry && (
                    <button onClick={onRetry}>
                        Retry
                    </button>
                )}
            </div>
        );
    }

    return null;
}

export default ApiStatus;