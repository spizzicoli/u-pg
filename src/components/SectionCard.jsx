import React, { useId, useState } from 'react'
import { Paper, Box, Typography } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

export default function SectionCard({
  id,
  title,
  icon,
  className = '',
  large = false,
  defaultExpanded = true,
  embedded = false,
  children,
  action
}) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const contentId = `section-card-${useId()}`

  if (embedded) {
    return (
      <Box id={id} component="section" className={`section-subpanel ${className}`}>
        <Box className="section-subpanel__header">
          {icon && <span className="section-card__icon">{icon}</span>}
          <Typography variant="h6" component="h2" className="section-subpanel__title">
            {title}
          </Typography>
          {action}
        </Box>
        <Box className="section-subpanel__body">{children}</Box>
      </Box>
    )
  }

  return (
    <Paper
      id={id}
      component="section"
      elevation={0}
      className={`section-card ${large ? 'section-card--large' : ''} ${className}`}
    >
      <Box className="section-card__header">
        <Box
          component="button"
          type="button"
          className="section-card__toggle"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((open) => !open)}
        >
          <Typography variant="h6" component="span" className="section-card__title">
            {icon && <span className="section-card__icon">{icon}</span>}
            {title}
          </Typography>
          <ExpandMoreIcon className="section-card__expand" aria-hidden="true" />
        </Box>
        {action && <Box className="section-card__action">{action}</Box>}
      </Box>
      <Box className="section-card__body" id={contentId} hidden={!expanded}>
        {children}
      </Box>
    </Paper>
  )
}
