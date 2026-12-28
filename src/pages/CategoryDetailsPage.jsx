import { useParams } from "react-router";

const CategoryDetailsPage = () => {
  const { slug } = useParams();
  return <div> This is category for {slug}</div>;
};

export default CategoryDetailsPage;
