import React, { PureComponent } from 'react'

const rows = [
  { icon: 'stitch', text: 'стежок × нота мелодии' },
  { icon: 'cross', text: 'крестик × удар ритма' },
  { icon: 'knot', text: 'узелок × колокольчик' },
  { icon: 'silk', text: 'шелк × тянущийся звук' },
  { icon: 'spool', text: 'катушка × выбор голоса' },
  { icon: 'needle', text: 'игла × свой стежок' }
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
      for (let row = 0; row < 9; row++) {
        if (column == 0 || column == 9 || row == 0 || row == 8) {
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
      <li key={row.icon}>
        <svg width="34" height="34" viewBox="0 0 34 34">
          {icons[row.icon]}
        </svg>
        {row.text}
      </li>
    ))

    return (
      <div className="Menu" onMouseDown={(e) => e.stopPropagation()}>
        <svg className="border" width="400" height="360">
          {this.renderBorder()}
        </svg>
        <ul>{elements}</ul>
      </div>
    )
  }
}
