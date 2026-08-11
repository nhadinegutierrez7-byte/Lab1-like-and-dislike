import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
      like: 0,
      dislike: 0
    };
  }

  handleLike = () => {
    this.setState((prevState) => ({
      like: prevState.like + 1
    }));
  };

  handleDislike = () => {
    this.setState((prevState) => ({
      dislike: prevState.dislike + 1
    }));
  };

  render() {
    return (
      <div className="content-rating">
    <p>
      <strong>FUN FACTS</strong><br />
      Lastly, honey can last for a very long time without spoiling. Archaeologists have even found ancient honey
    <br />
      that was still preserved. This is because honey has very little water and is naturally acidic, making it difficult
    <br />
      for many microorganisms to grow in it.
    </p>

        <div className="rating-buttons">
          <button className="like-button" onClick={this.handleLike}>
            Like ({this.state.like})
          </button>

          <button className="dislike-button" onClick={this.handleDislike}>
            Dislike ({this.state.dislike})
          </button>
        </div>
      </div>
    );
  }
}

export default ContentRating;