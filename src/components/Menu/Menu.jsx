import React, { PureComponent } from 'react'

const rows = [
  { icon: 'stitch', text: 'стежок × нота мелодии' },
  { icon: 'cross', text: 'крестик × удар ритма' },
  { icon: 'knot', text: 'узелок × колокольчик' },
  { icon: 'silk', text: 'шелк × тянущийся звук' },
  { icon: 'spool', text: 'катушка × выбор голоса' },
  { icon: 'needle', text: 'игла × свой стежок' }
]

const buttons = [
  {
    text: 'стереть узор',
    fill: 'none',
    d: 'M7.6 2.4H12.4M2.9 5.6H17.1M15.5 5.6L14.9 13.8C14.9 15.1 14.8 15.7 14.5 16.2C14.3 16.6 14 16.9 13.5 17.1C13 17.4 12.4 17.4 11.2 17.4H8.8C7.6 17.4 7 17.4 6.5 17.1C6 16.9 5.7 16.6 5.5 16.2C5.2 15.7 5.1 15.1 5.1 13.8L4.5 5.6'
  },
  {
    text: 'вернуть узор',
    fill: 'none',
    d: 'M11.3 7.5H16.1V2.6M16.1 7.5C15 5.3 12.7 3.9 10.1 3.9C6.4 3.9 3.4 6.9 3.4 10.6C3.4 14.3 6.4 17.4 10.1 17.4C13.2 17.4 15.9 15.2 16.6 12.3'
  },
  {
    text: 'шить / пауза',
    fill: 'var(--ink)',
    d: 'M6.2 14.7V5.3L13.8 10L6.2 14.7Z'
  }
]

const icons = {
  stitch: <path d="M4 17H30" stroke="var(--poppy)" strokeWidth="8" />,
  cross: (
    <path d="M7 7L27 27M27 7L7 27" stroke="var(--hot-pink)" strokeWidth="8" />
  ),
  knot: <circle cx="17" cy="17" r="10" fill="var(--olive)" />,
  silk: <path d="M3 24C12 4 22 30 31 10" stroke="var(--sky)" strokeWidth="7" />,
  spool: (
    <>
      <circle cx="17" cy="17" r="14" fill="var(--hot-pink)" />
      <circle cx="17" cy="17" r="5" fill="var(--ink)" />
    </>
  ),
  needle: <path d="M4 30L30 4" stroke="var(--ink)" strokeWidth="4" />
}

export default class Menu extends PureComponent {
  constructor(props) {
    super(props)
  }

  renderBorder() {
    const crosses = []

    for (let column = 0; column < 10; column++) {
      for (let row = 0; row < 12; row++) {
        if (column == 0 || column == 9 || row == 0 || row == 11) {
          const x = column * 40 + 20
          const y = row * 40 + 20

          crosses.push(
            <path
              key={column + '-' + row}
              d={`M${x - 12} ${y - 12}L${x + 12} ${y + 12}M${x + 12} ${y - 12}L${x - 12} ${y + 12}`}
            />
          )
        }
      }
    }

    return crosses
  }

  render() {
    const elements = rows.map((row) => (
      <div className="voice" key={row.icon}>
        <svg width="34" height="34" viewBox="0 0 34 34">
          {icons[row.icon]}
        </svg>
        {row.text}
      </div>
    ))

    const buttonElements = buttons.map((button) => (
      <div className="button" key={button.text}>
        <svg width="20" height="20" viewBox="0 0 20 20">
          <path d={button.d} fill={button.fill} />
        </svg>
        {button.text}
      </div>
    ))

    return (
      <div className="Menu" onMouseDown={(e) => e.stopPropagation()}>
        <svg className="border" width="400" height="480">
          {this.renderBorder()}
        </svg>

        <div className="panel">
          {elements}
          <div className="divider" />
          <div className="buttons">{buttonElements}</div>
        </div>
      </div>
    )
  }
}
