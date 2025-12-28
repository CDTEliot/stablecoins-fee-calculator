export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { apiKey } = req.body;

  // Handle demo mode
  if (apiKey === 'demo' || apiKey === 'rk_demo_123') {
    return res.status(200).json({
      monthlyVolume: 127500,
      totalPayouts: 89,
      hasData: true,
      isDemo: true
    });
  }

  // Validate API key format (restricted keys start with rk_)
  if (!apiKey || !apiKey.startsWith('rk_')) {
    return res.status(400).json({ error: 'Invalid key format. Use a restricted key (rk_...) or type "demo"' });
  }

  try {
    const thirtyDaysAgo = Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60);

    // Fetch payouts and transfers in parallel
    const [payoutsRes, transfersRes] = await Promise.all([
      fetch(`https://api.stripe.com/v1/payouts?created[gte]=${thirtyDaysAgo}&limit=100`, {
        headers: { 'Authorization': `Bearer ${apiKey}` }
      }),
      fetch(`https://api.stripe.com/v1/transfers?created[gte]=${thirtyDaysAgo}&limit=100`, {
        headers: { 'Authorization': `Bearer ${apiKey}` }
      })
    ]);

    // Check for auth errors
    if (!payoutsRes.ok) {
      const error = await payoutsRes.json();
      const message = error.error?.message || 'Failed to authenticate';
      
      // Provide helpful error messages
      if (message.includes('permission')) {
        return res.status(403).json({ 
          error: 'This key needs "Payouts: Read" and "Transfers: Read" permissions' 
        });
      }
      
      return res.status(payoutsRes.status).json({ error: message });
    }

    const payouts = await payoutsRes.json();
    const transfers = transfersRes.ok ? await transfersRes.json() : { data: [] };

    // Calculate total volume
    let totalVolume = 0;
    
    if (payouts.data && payouts.data.length > 0) {
      payouts.data.forEach(payout => {
        totalVolume += (payout.amount || 0) / 100;
      });
    }

    if (transfers.data && transfers.data.length > 0) {
      transfers.data.forEach(transfer => {
        totalVolume += (transfer.amount || 0) / 100;
      });
    }

    const totalCount = (payouts.data?.length || 0) + (transfers.data?.length || 0);

    return res.status(200).json({
      monthlyVolume: totalVolume,
      totalPayouts: totalCount,
      hasData: totalCount > 0
    });

  } catch (error) {
    console.error('Stripe API error:', error);
    return res.status(500).json({ error: 'Failed to fetch Stripe data' });
  }
}
