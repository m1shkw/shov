import classnames from 'classnames'
import React, { PureComponent } from 'react'

export default class Spools extends PureComponent {
  constructor(props) {
    super(props)
  }

  render() {
    const { voices, voice, handleSpoolClick } = this.props

    const elements = voices.map((spool) => {
      const classes = classnames({
        spool: true,
        selected: spool.name == voice
      })

      return (
        <div
          key={spool.name}
          className={classes}
          style={{ backgroundColor: spool.color }}
          onClick={() => handleSpoolClick(spool.name)}
        />
      )
    })

    return (
      <div className="Spools" onMouseDown={(e) => e.stopPropagation()}>
        {elements}
      </div>
    )
  }
}
