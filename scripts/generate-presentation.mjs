import fs from 'node:fs/promises'
import path from 'node:path'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const width = 960
const height = 540
const margin = 58

const colors = {
  red: rgb(0.95, 0.12, 0.02),
  redDark: rgb(0.43, 0.03, 0.03),
  cream: rgb(0.97, 0.94, 0.9),
  creamDeep: rgb(0.91, 0.86, 0.79),
  ink: rgb(0.25, 0.11, 0.08),
  white: rgb(1, 1, 1),
  whiteSoft: rgb(0.98, 0.93, 0.92),
  line: rgb(0.98, 0.78, 0.74),
}

const deck = [
  {
    eyebrow: 'FinkelAI Rebrand Deck',
    title: 'From Finkel & Garf to FinkelAI',
    subtitle:
      'A five-page presentation defining the shift from brewery-era brand equity to an AI wind farm and AI centers platform.',
    stats: [
      ['Brand', 'FinkelAI'],
      ['Domain', 'finkel.ai'],
      ['Positioning', 'AI wind farm AI centers'],
    ],
  },
  {
    eyebrow: '01 / What It Is',
    title: 'A renewable-first AI infrastructure company.',
    body:
      'FinkelAI proposes a network of AI centers powered by wind-led generation, storage smoothing, and visible industrial operations. The idea is not just software or a data center. It is a branded energy-and-compute platform where power production, inference, training, and deployment are presented as one integrated system.',
    bullets: [
      'AI wind farm as the source narrative and energy backbone',
      'AI centers as physical nodes for training, serving, and field operations',
      'A bold industrial brand that turns infrastructure into a public-facing product',
    ],
  },
  {
    eyebrow: '02 / System Design',
    title: 'How the platform works.',
    columns: [
      {
        heading: 'Generation',
        points: [
          'Wind assets establish the renewable power story.',
          'Battery support smooths volatility and protects uptime.',
          'Energy availability informs workload routing and cost posture.',
        ],
      },
      {
        heading: 'Compute',
        points: [
          'AI centers run model serving, training, storage, and orchestration.',
          'Distributed nodes support edge deployment and regional latency goals.',
          'Hardware is framed as visible infrastructure, not hidden back office.',
        ],
      },
      {
        heading: 'Interface',
        points: [
          'The brand communicates certainty, scale, and industrial credibility.',
          'The homepage, deck, and domain position FinkelAI as a category creator.',
          'Operations can be sold as infrastructure, capability, and place.',
        ],
      },
    ],
  },
  {
    eyebrow: '03 / Why It Matters',
    title: 'A differentiated story for capital, talent, and customers.',
    body:
      'Most AI brands look like software wrappers. FinkelAI can stand apart by owning a concrete thesis: renewable-powered compute with an unmistakable visual identity. The result is easier investor storytelling, stronger public memorability, and a credible path to real-world infrastructure partnerships.',
    callouts: [
      ['Capital', 'Investable narrative with physical infrastructure gravity'],
      ['Talent', 'Mission combines AI, energy, systems, and design'],
      ['Customers', 'Memorable positioning versus generic cloud AI vendors'],
    ],
  },
  {
    eyebrow: '04 / Launch Path',
    title: 'What to do next.',
    body:
      'Launch the rebrand in stages: establish the website and domain, publish the core narrative, and then convert the concept into a detailed roadmap for sites, power, hardware, and partnerships. The immediate goal is clarity. The second goal is legitimacy. The third goal is execution.',
    bullets: [
      'Point finkel.ai to the new site and make the rebrand public',
      'Publish a sharper technical and business thesis for the AI wind farm concept',
      'Develop a partner-facing memo covering power, compute, siting, and economics',
      'Turn the first deck and landing page into fundraising and recruiting assets',
    ],
    footerNote: 'Prepared as an initial presentation for external sharing.',
  },
]

function wrapText(text, font, size, maxWidth) {
  const words = text.split(/\s+/)
  const lines = []
  let current = ''

  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    const nextWidth = font.widthOfTextAtSize(next, size)
    if (nextWidth <= maxWidth || !current) {
      current = next
    } else {
      lines.push(current)
      current = word
    }
  }

  if (current) lines.push(current)
  return lines
}

function drawParagraph(page, text, x, y, maxWidth, font, size, color, lineGap = 1.28) {
  const lines = wrapText(text, font, size, maxWidth)
  let cursor = y

  for (const line of lines) {
    page.drawText(line, { x, y: cursor, font, size, color })
    cursor -= size * lineGap
  }

  return cursor
}

function drawBullets(page, items, x, y, maxWidth, font, size, color) {
  let cursor = y
  for (const item of items) {
    page.drawCircle({
      x: x + 5,
      y: cursor + size - 2,
      size: 3,
      color,
    })
    cursor = drawParagraph(page, item, x + 18, cursor, maxWidth - 18, font, size, color, 1.3) - 12
  }
  return cursor
}

function drawTopBar(page, eyebrow, boldFont) {
  page.drawText(eyebrow, {
    x: margin,
    y: height - 42,
    font: boldFont,
    size: 12,
    color: colors.white,
  })

  page.drawText('FINKELAI', {
    x: width - margin - 72,
    y: height - 42,
    font: boldFont,
    size: 12,
    color: colors.white,
  })

  page.drawLine({
    start: { x: margin, y: height - 54 },
    end: { x: width - margin, y: height - 54 },
    thickness: 1,
    color: colors.line,
  })
}

function drawWindmill(page, centerX, centerY, scale = 1) {
  const rOuter = 110 * scale
  const rInner = 78 * scale
  const bladeLength = 82 * scale
  const bladeWidth = 16 * scale

  page.drawCircle({
    x: centerX,
    y: centerY,
    size: rOuter,
    borderColor: colors.white,
    borderWidth: 4,
    opacity: 0.95,
  })

  page.drawCircle({
    x: centerX,
    y: centerY,
    size: rInner,
    borderColor: colors.white,
    borderWidth: 1,
    opacity: 0.45,
  })

  page.drawRectangle({
    x: centerX - bladeWidth / 2,
    y: centerY + 14 * scale,
    width: bladeWidth,
    height: bladeLength,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })
  page.drawRectangle({
    x: centerX + 14 * scale,
    y: centerY - bladeWidth / 2,
    width: bladeLength,
    height: bladeWidth,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })
  page.drawRectangle({
    x: centerX - bladeWidth / 2,
    y: centerY - bladeLength - 14 * scale,
    width: bladeWidth,
    height: bladeLength,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })
  page.drawRectangle({
    x: centerX - bladeLength - 14 * scale,
    y: centerY - bladeWidth / 2,
    width: bladeLength,
    height: bladeWidth,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })

  page.drawCircle({
    x: centerX,
    y: centerY,
    size: 20 * scale,
    color: colors.white,
    borderColor: colors.white,
    borderWidth: 2,
  })

  page.drawRectangle({
    x: centerX - 10 * scale,
    y: centerY - 94 * scale,
    width: 20 * scale,
    height: 95 * scale,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })

  page.drawRectangle({
    x: centerX - 40 * scale,
    y: centerY - 128 * scale,
    width: 80 * scale,
    height: 20 * scale,
    color: colors.white,
    opacity: 0.1,
    borderColor: colors.white,
    borderWidth: 4,
  })
}

function drawPageNumber(page, pageNumber, boldFont) {
  page.drawText(String(pageNumber).padStart(2, '0'), {
    x: width - margin - 20,
    y: 24,
    font: boldFont,
    size: 11,
    color: colors.redDark,
  })
}

async function main() {
  const pdf = await PDFDocument.create()
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const regular = await pdf.embedFont(StandardFonts.Helvetica)

  for (const [index, slide] of deck.entries()) {
    const page = pdf.addPage([width, height])

    page.drawRectangle({ x: 0, y: 0, width, height, color: colors.red })
    page.drawRectangle({ x: 0, y: 0, width, height: 110, color: colors.cream })
    page.drawRectangle({
      x: width - 250,
      y: 110,
      width: 250,
      height: height - 110,
      color: rgb(0.43, 0.03, 0.03, 0.12),
    })

    drawTopBar(page, slide.eyebrow, bold)

    if (index === 0) {
      page.drawText(slide.title, {
        x: margin,
        y: height - 145,
        font: bold,
        size: 34,
        color: colors.white,
      })

      drawParagraph(page, slide.subtitle, margin, height - 195, 420, regular, 17, colors.whiteSoft)

      drawWindmill(page, 735, 300, 1.05)

      let statY = 170
      for (const [label, value] of slide.stats) {
        page.drawRectangle({
          x: margin,
          y: statY,
          width: 220,
          height: 50,
          color: colors.white,
          opacity: 0.08,
          borderColor: colors.line,
          borderWidth: 1,
        })
        page.drawText(label.toUpperCase(), {
          x: margin + 14,
          y: statY + 31,
          font: bold,
          size: 9,
          color: colors.whiteSoft,
        })
        page.drawText(value, {
          x: margin + 14,
          y: statY + 12,
          font: bold,
          size: 16,
          color: colors.white,
        })
        statY += 64
      }
    } else if (slide.columns) {
      page.drawText(slide.title, {
        x: margin,
        y: height - 128,
        font: bold,
        size: 28,
        color: colors.white,
      })

      const columnWidth = 245
      const startY = height - 205
      slide.columns.forEach((column, columnIndex) => {
        const x = margin + columnIndex * (columnWidth + 24)
        page.drawRectangle({
          x,
          y: 118,
          width: columnWidth,
          height: 250,
          color: colors.white,
          opacity: 0.08,
          borderColor: colors.line,
          borderWidth: 1,
        })
        page.drawText(column.heading.toUpperCase(), {
          x: x + 16,
          y: startY,
          font: bold,
          size: 14,
          color: colors.white,
        })
        drawBullets(page, column.points, x + 16, startY - 32, columnWidth - 32, regular, 13, colors.whiteSoft)
      })

      drawWindmill(page, width - 115, 86, 0.34)
    } else if (slide.callouts) {
      page.drawText(slide.title, {
        x: margin,
        y: height - 128,
        font: bold,
        size: 30,
        color: colors.white,
      })

      drawParagraph(page, slide.body, margin, height - 178, 520, regular, 16, colors.whiteSoft)

      let boxY = 210
      for (const [label, value] of slide.callouts) {
        page.drawRectangle({
          x: margin,
          y: boxY,
          width: 300,
          height: 74,
          color: colors.white,
          opacity: 0.08,
          borderColor: colors.line,
          borderWidth: 1,
        })
        page.drawText(label.toUpperCase(), {
          x: margin + 16,
          y: boxY + 49,
          font: bold,
          size: 10,
          color: colors.whiteSoft,
        })
        drawParagraph(page, value, margin + 16, boxY + 27, 260, bold, 15, colors.white)
        boxY -= 88
      }

      drawWindmill(page, 760, 258, 1.1)
    } else {
      page.drawText(slide.title, {
        x: margin,
        y: height - 128,
        font: bold,
        size: 30,
        color: colors.white,
      })

      let cursor = drawParagraph(page, slide.body, margin, height - 180, 520, regular, 16, colors.whiteSoft)
      if (slide.bullets) {
        cursor -= 12
        drawBullets(page, slide.bullets, margin, cursor, 520, regular, 14, colors.white)
      }

      drawWindmill(page, 780, 286, 0.92)

      if (slide.footerNote) {
        page.drawText(slide.footerNote, {
          x: margin,
          y: 30,
          font: regular,
          size: 11,
          color: colors.redDark,
        })
      }
    }

    page.drawText('finkel.ai', {
      x: margin,
      y: 28,
      font: bold,
      size: 12,
      color: colors.redDark,
    })

    drawPageNumber(page, index + 1, bold)
  }

  const bytes = await pdf.save()
  const outputPath = path.join('/data/workspace/public', 'finkelai-presentation.pdf')
  await fs.writeFile(outputPath, bytes)
  console.log(`Wrote ${outputPath}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
