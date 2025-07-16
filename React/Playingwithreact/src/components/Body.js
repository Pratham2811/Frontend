const Body = () => {
    return (
      <div className="body">
        <div className="search">
          <h4>Search</h4>
        </div>
        <div className="resto-container">
          {/*for reusability create restraunt card component*/}
         
  
          {resList.map((resturant) => (
            <RestoCard key={resturant.info.id} resData={resturant} />
          ))}
        </div>
      </div>
    );
  };
  export default Body