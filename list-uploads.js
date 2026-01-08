import { execSync } from 'child_process'

console.log('╔════════════════════════════════════════════════════════════╗')
console.log('║        📋 STORACHA UPLOADS LISTING                        ║')
console.log('╚════════════════════════════════════════════════════════════╝')
console.log()

try {
  console.log('🔍 Fetching uploads from Storacha CLI...')
  console.log()
  
  // Execute storacha ls command
  const output = execSync('storacha ls --shards --json', { 
    encoding: 'utf8'
  })
  
  // Split by newlines to get individual upload records
  const lines = output.trim().split('\n').filter(line => line.trim())
  const uploads = lines.map(line => JSON.parse(line))
  
  console.log('═'.repeat(70))
  console.log(`  TOTAL UPLOADS: ${uploads.length}`)
  console.log('═'.repeat(70))
  console.log()
  
  if (uploads.length === 0) {
    console.log('📭 No uploads found in this space.')
    console.log()
    console.log('💡 To upload files, run:')
    console.log('   storacha up <your-file>')
    console.log()
  } else {
    // Display each upload with detailed information
    uploads.forEach((upload, index) => {
      console.log(`┌─ Upload #${index + 1}`)
      console.log(`│`)
      
      // Handle root CID (could be object with "/" key or direct string)
      const rootCID = upload.root['/'] || upload.root
      console.log(`│  📄 Root CID: ${rootCID}`)
      
      // Format date
      const uploadDate = new Date(upload.insertedAt || upload.updatedAt)
      console.log(`│  📅 Uploaded: ${uploadDate.toLocaleString()}`)
      
      if (upload.shards && upload.shards.length > 0) {
        console.log(`│  🔗 Shards: ${upload.shards.length} CAR file(s)`)
        console.log(`│`)
        console.log(`│  CAR CIDs (Shards):`)
        upload.shards.forEach((shard, i) => {
          // Extract CID from shard object
          const shardCID = shard['/'] || shard
          console.log(`│    ${i + 1}. ${shardCID}`)
        })
      } else {
        console.log(`│  🔗 Shards: 0 CAR file(s)`)
      }
      
      console.log(`└${'─'.repeat(68)}`)
      console.log()
    })
    
    console.log('✅ Listing complete!')
    console.log()
    
    // Calculate and display summary
    const totalShards = uploads.reduce((acc, u) => acc + (u.shards?.length || 0), 0)
    console.log(`📊 Summary:`)
    console.log(`   • Total Uploads: ${uploads.length}`)
    console.log(`   • Total Shards (CAR files): ${totalShards}`)
    console.log(`   • Average Shards per Upload: ${(totalShards / uploads.length).toFixed(1)}`)
    console.log()
    console.log('═'.repeat(70))
  }
  
} catch (error) {
  console.log()
  console.log('❌ ERROR:', error.message)
  console.log()
  console.log('💡 Troubleshooting:')
  console.log('   1. Check if CLI is installed: storacha --version')
  console.log('   2. Verify you are logged in: storacha whoami')
  console.log('   3. Check if space is selected: storacha space ls')
  console.log('   4. Try running manually: storacha ls --shards')
  console.log()
  
  if (error.stderr) {
    console.log('Error details:', error.stderr.toString())
  }
}