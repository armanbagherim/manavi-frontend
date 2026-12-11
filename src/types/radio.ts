export interface RadioStationDto {
  title: string
  description: string
  stream_url?: string | null
  cover: string | null
}

export interface RadioTrackDto {
  id: number
  title: string
  audio_url?: string | null
  audio?: string | null
  created_at?: string
}

export interface RadioPageDto {
  station: RadioStationDto | null
  tracks: RadioTrackDto[]
}
