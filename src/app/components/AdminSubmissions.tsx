import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';

interface SubmissionItem {
  id: string;
  createdAt: string;
  payload: any;
}

interface AdminSubmissionsProps {
  onBack: () => void;
}

export function AdminSubmissions({ onBack }: AdminSubmissionsProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<SubmissionItem[]>([]);

  useEffect(() => {
    let mounted = true;
    import('@/utils/api').then(({ getSubmissions }) =>
      getSubmissions()
        .then((data) => { if (mounted) { setItems(data); setLoading(false); } })
        .catch((err) => { if (mounted) { setError(String(err.message || err)); setLoading(false); } })
    );
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <div>Loading...</div>}
            {error && <div className="text-red-600">{error}</div>}
            {!loading && !error && (
              <div className="space-y-3">
                {items.length === 0 && <div className="text-sm">No submissions yet.</div>}
                {items.map((s) => (
                  <div key={s.id} className="p-4 border rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm text-muted-foreground">{s.id}</div>
                      <div className="text-xs text-gray-500">{new Date(s.createdAt).toLocaleString()}</div>
                    </div>
                    <pre className="text-xs overflow-auto max-h-48">{JSON.stringify(s.payload, null, 2)}</pre>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
