export const Banner = ({ title, breadcrumbs }) => {
    return (
      <div className="container-fluid banner">
        <div className="container">
          <h3>{title}</h3>
          <nav style={{ "--bs-breadcrumb-divider": "'>'" }} aria-label="breadcrumb" className="breadcrumb">
            <ol className="breadcrumb">
              {breadcrumbs.map((crumb, index) => (
                <li
                  key={index}
                  className={`breadcrumb-item ${index === breadcrumbs.length - 1 ? "active" : ""}`}
                  aria-current={index === breadcrumbs.length - 1 ? "page" : undefined}
                >
                  {crumb.link ? <a href={crumb.link}>{crumb.label}</a> : crumb.label}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    );
  };