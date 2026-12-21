import { Box, CircularProgress } from '@mui/material'
import React from 'react'

function Loading() {
	return (
		<Box
			sx={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '200px',
				width: '100%',
			}}
		>
			<CircularProgress />
		</Box>
	)
}

export default Loading
