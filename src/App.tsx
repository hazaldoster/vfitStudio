import { Layout } from '@/shared/ui'
import { GenerationHeader } from '@/features/generation'
import { WardrobeSidebar } from '@/features/wardrobe'
import { ModelCanvas } from '@/features/model'

function App() {
  return (
    <div className="w-full h-full bg-slate-900 text-white">
      <Layout>
        <GenerationHeader />
        <div className="flex flex-1 overflow-hidden">
          <WardrobeSidebar />
          <ModelCanvas />
        </div>
      </Layout>
    </div>
  )
}

export default App
