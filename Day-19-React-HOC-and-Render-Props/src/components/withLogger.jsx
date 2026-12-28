import { useEffect } from "react";

function withLogger(WrappedComponent) {
    const componentName =
        WrappedComponent.displayName ||
        WrappedComponent.name ||
        "Component";

    function LoggedComponent(props) {
        useEffect(() => {
            console.log(
                `[withLogger] ${componentName} mounted`
            );

            return () => {
                console.log(
                    `[withLogger] ${componentName} unmounted`
                );
            };
        }, []);

        useEffect(() => {
            console.log(
                `[withLogger] ${componentName} rendered`
            );
        });

        return <WrappedComponent {...props} />;
    }

    LoggedComponent.displayName =
        `withLogger(${componentName})`;

    return LoggedComponent;
}

export default withLogger;