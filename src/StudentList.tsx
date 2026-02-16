type StudentListProps = {
    Students: string[];
    };


const StudentListProps = ({ Students }: StudentListProps) => {
    return (
            <ul>
                {Students.map((Registered, index) => (
                    <li key={index}>{Registered}</li>
                ))}
            </ul>
    );
};

export default StudentListProps;