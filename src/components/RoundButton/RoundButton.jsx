import classnames from 'classnames'
import React, { PureComponent } from 'react'

const icons = {
  menu: ['M23 24H39', 'M23 31H39', 'M23 38H39'],
  close: ['M25.3 25L36.6 36.3', 'M36.3 25L25 36.3'],
  pause: ['M26.1 23.1V39.1', 'M36.1 23.1V39.1'],
  play: ['M26 22L40 31L26 40Z'],
  clear: [
    'M27 18H35M19 23.5H43M40.3 23.5L39.4 37.5C39.3 39.6 39.2 40.7 38.7 41.5C38.3 42.2 37.7 42.7 37 43.1C36.2 43.5 35.1 43.5 33 43.5H29C26.9 43.5 25.8 43.5 25 43.1C24.3 42.7 23.7 42.2 23.3 41.5C22.8 40.7 22.7 39.6 22.6 37.5L21.7 23.5'
  ],
  restart: [
    'M33.2 26.3H41.1V18M41.1 26.3C39.3 22.6 35.5 20.1 31.2 20.1C25 20.1 20 25.2 20 31.5C20 37.9 25 43 31.2 43C36.4 43 40.8 39.3 42 34.4'
  ]
}

export default class RoundButton extends PureComponent {
  constructor(props) {
    super(props)
  }

  render() {
    const { name, icon, handleClick } = this.props

    const classes = classnames({
      RoundButton: true,
      [name]: true
    })

    const lines = icons[icon].map((d) => <path key={d} d={d} />)

    return (
      <div
        className={classes}
        onClick={handleClick}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <svg width="63" height="63" viewBox="0 0 63 63">
          <circle cx="31.1" cy="31.1" r="22" />
          {lines}
        </svg>
      </div>
    )
  }
}
