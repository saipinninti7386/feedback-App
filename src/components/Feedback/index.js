// Write your React code here.

import './index.css'
import {Component} from 'react'

class Feedback extends Component {
  state = {isClicked: false}

  changeCard = () => {
    this.setState({isClicked: true})
  }

  render() {
    const {resources} = this.props
    const {emojis, loveEmojiUrl} = resources
    const {isClicked} = this.state

    return (
      <div className="main_container">
        {!isClicked ? (
          <div className="card_container">
            <h1 className="main_heading">
              How satisfied are you with our customer support performance?
            </h1>

            <ul className="list_container">
              {emojis.map(each => (
                <li key={each.id} className="icon">
                  <button
                    type="button"
                    className="emoji_button"
                    onClick={this.changeCard}
                  >
                    <img
                      src={each.imageUrl}
                      alt={each.name}
                      className="emoji"
                    />
                  </button>
                  <p>{each.name}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="second_container">
            <img src={loveEmojiUrl} alt="love emoji" />
            <h1 className="main_heading">Thank You</h1>
          </div>
        )}
      </div>
    )
  }
}

export default Feedback
