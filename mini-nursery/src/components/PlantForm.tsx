const PlantForm = () => { 
  return ( 
    <div className="card mb-3"> 
      <div className="card-header bg-light"> 
        <h5 className="mb-0">Add New Plant (UI-only)</h5> 
      </div> 
      <div className="card-body"> 
        <form>
              <div className="row mb-3"> 
            <div className="col-md-6"> 
              <label htmlFor="plantName" className="form-label"> 
                Plant name 
              </label> 
              <input 
                type="text" 
                className="form-control" 
                id="plantName" 
                disabled 
              /> 
            </div> 
            <div className="col-md-6"> 
              <label htmlFor="scientificName" className="form-label"> 
                Scientific name 
              </label> 
              <input 
                type="text" 
                className="form-control" 
                id="scientificName" 
                disabled 
              /> 
            </div> 
          </div> 
 
          <div className="row mb-3"> 
            <div className="col-md-4"> 
              <label htmlFor="difficulty" className="form-label"> 
                Difficulty 
              </label> 
              <select className="form-select" id="difficulty" disabled> 
                <option value="">Select...</option> 
                <option value="Easy">Easy</option> 
                <option value="Medium">Medium</option> 
                <option value="Hard">Hard</option> 
              </select> 
            </div> 
            <div className="col-md-4"> 
              <label htmlFor="light" className="form-label"> 
                Light 
              </label> 
              <select className="form-select" id="light" disabled> 
                <option value="">Select...</option> 
                <option value="Low">Low</option> 
                <option value="Medium">Medium</option> 
                       <option value="Bright">Bright</option> 
              </select> 
            </div> 
            <div className="col-md-4"> 
              <label htmlFor="water" className="form-label"> 
                Water 
              </label> 
              <select className="form-select" id="water" disabled> 
                <option value="">Select...</option> 
                <option value="Low">Low</option> 
                <option value="Moderate">Moderate</option> 
                <option value="Frequent">Frequent</option> 
              </select> 
            </div> 
          </div> 
 
          <div className="mb-3"> 
            <label htmlFor="description" className="form-label"> 
              Short description 
            </label> 
            <textarea 
              className="form-control" 
              id="description" 
              rows={3} 
              disabled 
            ></textarea> 
          </div> 
 
          <div className="d-flex gap-2"> 
            <button type="button" className="btn btn-primary" disabled> 
              Add Plant 
            </button> 
            <button type="button" className="btn btn-secondary" disabled> 
              Clear 
            </button> 
          </div> 
        </form> 
      </div> 
    </div> 
  ); 
}; 
 
export default PlantForm;
