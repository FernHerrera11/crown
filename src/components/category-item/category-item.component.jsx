import './category-item.styles.scss';

const CategoryItem = ({ category }) => {
  const { imageUrl, title, name, } = category;
  return (
    <div className='category-container'>
      <div
        className='background-image'
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />
      <div className='category-body-container'>
        <h2>{title}</h2>
        <p>Shop Now</p>
        <span>{name}</span>
      </div>
    </div>
  );
};

export default CategoryItem;
