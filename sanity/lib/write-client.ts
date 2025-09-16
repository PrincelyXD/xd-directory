
import "server-only"

import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, token} from '../env'

export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token
})


if(!writeClient.config().token) {
 throw new Error(
    'No token provided for writeClient. This is fine for reading data, but you will not be able to create or update documents.'
  )
}