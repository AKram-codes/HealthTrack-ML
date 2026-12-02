import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'

const predictionResponse = {
  predictions: [
    { condition: 'Seasonal Allergies', confidence: 0.8 },
    { condition: 'Common Cold', confidence: 0.5 },
    { condition: 'Influenza', confidence: 0.2 },
  ],
  recognized_symptoms: ['sneezing'],
}

describe('HealthTrack AI workflow', () => {
  beforeEach(() => { localStorage.clear(); vi.restoreAllMocks() })

  it('shows exact validation for an empty submission', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /analyze symptoms/i }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter at least one symptom')
  })

  it('adds and removes symptoms', async () => {
    render(<App />)
    const search = screen.getByPlaceholderText('Search or type a symptom')
    await userEvent.type(search, 'sneez')
    await userEvent.click(screen.getByRole('option', { name: /sneezing/i }))
    expect(screen.getByText('sneezing')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Remove sneezing' }))
    expect(screen.queryByRole('button', { name: 'Remove sneezing' })).not.toBeInTheDocument()
  })

  it('shows every matching supported symptom while typing', async () => {
    render(<App />)
    await userEvent.type(screen.getByPlaceholderText('Search or type a symptom'), 's')
    expect(screen.getByRole('option', { name: 'sound sensitivity' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'shortness of breath' })).toBeInTheDocument()
  })

  it('renders results from the API and saves them', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue(new Response(JSON.stringify(predictionResponse), { status: 200 }))
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /sneezing/i }))
    await userEvent.click(screen.getByRole('button', { name: /analyze symptoms/i }))
    await waitFor(() => expect(screen.getByText('Seasonal Allergies')).toBeInTheDocument())
    expect(screen.getByText('80%')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /save these results/i }))
    expect(screen.getByText('Results saved locally')).toBeInTheDocument()
    expect(localStorage.getItem('healthtrack-saved-result')).toContain('Seasonal Allergies')
    await userEvent.click(screen.getByRole('button', { name: /keep exploring/i }))
    expect(screen.getByRole('heading', { name: 'Tell us how you feel' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /saved results/i }))
    expect(screen.getByRole('heading', { name: 'Your saved results' })).toBeInTheDocument()
    expect(screen.getByText('Seasonal Allergies')).toBeInTheDocument()
  })

  it('shows the required prediction failure message', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('offline'))
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /sneezing/i }))
    await userEvent.click(screen.getByRole('button', { name: /analyze symptoms/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Unable to predict conditions at this time'))
  })
})

