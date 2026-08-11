import { useParams } from "react-router-dom";

export default function EventDetails() {

    const { id } = useParams();

    return (
        <div className="container mt-4">
            <h2>Event Details</h2>
            <h4>Event ID: {id}</h4>
        </div>
    );

}