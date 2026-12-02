import FileCard from "./FileCard";

const CardGrid = ({Response,fileSelection}) => {
    return(
    <>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {Response.map((response) => (
                <FileCard key={response.id} data={response} fileSelection={fileSelection}/>
            ))}
        </div>
    </>
    );
}

export default CardGrid;