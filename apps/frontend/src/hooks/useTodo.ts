import { useQuery } from '@tanstack/react-query';
import { getTodos } from '../api/requests';
import type { Todo } from '@repo/types';
import { useEffect, useState } from 'react';

export const todosQueryKey = (query?: string) => query ? ['todos', 'search', query] : ['todos'];

export function useTodos(searchQuery?: string) {
	const [debouncedQuery, setDebouncedQuery] = useState(searchQuery || '');

	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedQuery(searchQuery || '');
		}, 300); // 300ms debounce

		return () => clearTimeout(timer);
	}, [searchQuery]);

	return useQuery<Todo[], Error>({
		queryKey: todosQueryKey(debouncedQuery || undefined),
		queryFn: () => getTodos(debouncedQuery || undefined),
		staleTime: 30000, // 30 seconds
	});
}
