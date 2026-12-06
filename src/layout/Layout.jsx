import CatalogNav from "../components/CatalogNav";

 export default function Layout({children}) {
    return (
        <div className="min-h-screen flex flex-col items-center m-4">
        <CatalogNav />
        {children}
        </div>
    )
 }