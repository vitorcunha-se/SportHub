
const timesNBA = [
    // CONFERÊNCIA LESTE
    {
        id: "atlanta-hawks",
        nome: "Atlanta Hawks",
        sigla: "ATL",
        conferencia: "Leste",
        nbaId: 1610612737
    },
    {
        id: "boston-celtics",
        nome: "Boston Celtics",
        sigla: "BOS",
        conferencia: "Leste",
        nbaId: 1610612738
    },
    {
        id: "brooklyn-nets",
        nome: "Brooklyn Nets",
        sigla: "BKN",
        conferencia: "Leste",
        nbaId: 1610612751
    },
    {
        id: "charlotte-hornets",
        nome: "Charlotte Hornets",
        sigla: "CHA",
        conferencia: "Leste",
        nbaId: 1610612766
    },
    {
        id: "chicago-bulls",
        nome: "Chicago Bulls",
        sigla: "CHI",
        conferencia: "Leste",
        nbaId: 1610612741
    },
    {
        id: "cleveland-cavaliers",
        nome: "Cleveland Cavaliers",
        sigla: "CLE",
        conferencia: "Leste",
        nbaId: 1610612739
    },
    {
        id: "detroit-pistons",
        nome: "Detroit Pistons",
        sigla: "DET",
        conferencia: "Leste",
        nbaId: 1610612765
    },
    {
        id: "indiana-pacers",
        nome: "Indiana Pacers",
        sigla: "IND",
        conferencia: "Leste",
        nbaId: 1610612754
    },
    {
        id: "miami-heat",
        nome: "Miami Heat",
        sigla: "MIA",
        conferencia: "Leste",
        nbaId: 1610612748
    },
    {
        id: "milwaukee-bucks",
        nome: "Milwaukee Bucks",
        sigla: "MIL",
        conferencia: "Leste",
        nbaId: 1610612749
    },
    {
        id: "new-york-knicks",
        nome: "New York Knicks",
        sigla: "NYK",
        conferencia: "Leste",
        nbaId: 1610612752
    },
    {
        id: "orlando-magic",
        nome: "Orlando Magic",
        sigla: "ORL",
        conferencia: "Leste",
        nbaId: 1610612753
    },
    {
        id: "philadelphia-76ers",
        nome: "Philadelphia 76ers",
        sigla: "PHI",
        conferencia: "Leste",
        nbaId: 1610612755
    },
    {
        id: "toronto-raptors",
        nome: "Toronto Raptors",
        sigla: "TOR",
        conferencia: "Leste",
        nbaId: 1610612761
    },
    {
        id: "washington-wizards",
        nome: "Washington Wizards",
        sigla: "WAS",
        conferencia: "Leste",
        nbaId: 1610612764
    },

    // CONFERÊNCIA OESTE
    {
        id: "dallas-mavericks",
        nome: "Dallas Mavericks",
        sigla: "DAL",
        conferencia: "Oeste",
        nbaId: 1610612742
    },
    {
        id: "denver-nuggets",
        nome: "Denver Nuggets",
        sigla: "DEN",
        conferencia: "Oeste",
        nbaId: 1610612743
    },
    {
        id: "golden-state-warriors",
        nome: "Golden State Warriors",
        sigla: "GSW",
        conferencia: "Oeste",
        nbaId: 1610612744
    },
    {
        id: "houston-rockets",
        nome: "Houston Rockets",
        sigla: "HOU",
        conferencia: "Oeste",
        nbaId: 1610612745
    },
    {
        id: "la-clippers",
        nome: "LA Clippers",
        sigla: "LAC",
        conferencia: "Oeste",
        nbaId: 1610612746
    },
    {
        id: "los-angeles-lakers",
        nome: "Los Angeles Lakers",
        sigla: "LAL",
        conferencia: "Oeste",
        nbaId: 1610612747
    },
    {
        id: "memphis-grizzlies",
        nome: "Memphis Grizzlies",
        sigla: "MEM",
        conferencia: "Oeste",
        nbaId: 1610612763
    },
    {
        id: "minnesota-timberwolves",
        nome: "Minnesota Timberwolves",
        sigla: "MIN",
        conferencia: "Oeste",
        nbaId: 1610612750
    },
    {
        id: "new-orleans-pelicans",
        nome: "New Orleans Pelicans",
        sigla: "NOP",
        conferencia: "Oeste",
        nbaId: 1610612740
    },
    {
        id: "oklahoma-city-thunder",
        nome: "Oklahoma City Thunder",
        sigla: "OKC",
        conferencia: "Oeste",
        nbaId: 1610612760
    },
    {
        id: "phoenix-suns",
        nome: "Phoenix Suns",
        sigla: "PHX",
        conferencia: "Oeste",
        nbaId: 1610612756
    },
    {
        id: "portland-trail-blazers",
        nome: "Portland Trail Blazers",
        sigla: "POR",
        conferencia: "Oeste",
        nbaId: 1610612757
    },
    {
        id: "sacramento-kings",
        nome: "Sacramento Kings",
        sigla: "SAC",
        conferencia: "Oeste",
        nbaId: 1610612758
    },
    {
        id: "san-antonio-spurs",
        nome: "San Antonio Spurs",
        sigla: "SAS",
        conferencia: "Oeste",
        nbaId: 1610612759
    },
    {
        id: "utah-jazz",
        nome: "Utah Jazz",
        sigla: "UTA",
        conferencia: "Oeste",
        nbaId: 1610612762
    }
];

// Adiciona automaticamente o endereço do logo oficial de cada equipe
const timesComLogos = timesNBA.map((time) => ({
    ...time,
    logo: `https://cdn.nba.com/logos/nba/${time.nbaId}/global/L/logo.svg`
}));

export default timesComLogos;