import { useRouteError } from "react-router-dom";
function ErrorPage () {
    const Error = useRouteError();
    return <div>Halaman ini tidak ada</div>
}
export default ErrorPage