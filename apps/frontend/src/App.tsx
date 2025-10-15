import './App.css'
import { useState } from 'react'
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry'
import { TodoRender } from './components/todo'
import { useTodos } from './hooks/useTodo'
import type { Todo } from '@repo/types'
import { Spinner } from './components/ui/spinner'
import { AlertCircle, Search } from 'lucide-react'
import { CreateTodoDialog } from './components/create-todo-dialog'
import { Input } from './components/ui/input'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const isSearching = searchQuery.trim().length > 0

  const { data, isLoading, isError, error } = useTodos(searchQuery)

  return (
    <div className='p-6'>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-6 mt-4 text-center">Todo app</h1>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <Input
              type="text"
              placeholder="Search todos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <CreateTodoDialog />
        </div>

        {isSearching && isLoading && (
          <div className="mt-3 flex items-center gap-2 text-sm text-neutral-600">
            <Spinner className="h-4 w-4" />
            <span>Searching...</span>
          </div>
        )}

        {isSearching && data && !isLoading && (
          <p className="mt-2 text-sm text-neutral-600">
            Found {data.length} result{data.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {isLoading && (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 py-8">
          <Spinner className="h-8 w-8 text-neutral-600" />
          <p className="text-sm text-neutral-600">Loading todos…</p>
        </div>
      )}

      {isError && (
        <div className="mt-6 mx-auto max-w-md rounded-lg border border-red-200 bg-red-50 p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-red-800">Failed to load todos</h3>
              <p className="mt-1 text-sm text-red-700">{error?.message || 'An error occurred'}</p>
            </div>
          </div>
        </div>
      )}

      {data && data.length > 0 && (
        <div className="mt-6">
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}
          >
            <Masonry gutter="16px">
              {data.map((t: Todo) => (
                <TodoRender key={t.id} todo={t} />
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      )}

      {data && data.length === 0 && !isLoading && !isError && (
        <div className="mt-6 text-center text-neutral-500">
          {isSearching ? `No todos match "${searchQuery}"` : 'No todos yet.'}
        </div>
      )}
    </div>
  )
}

export default App
