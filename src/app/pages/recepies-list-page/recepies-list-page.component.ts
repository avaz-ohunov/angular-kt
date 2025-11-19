import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RecepiesService } from '../../service/recipe/recepies.service';
import { RecepItemResponse } from '../../service/recipe/recipe.item.service';

@Component({
  selector: 'app-recepies-list-page',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './recepies-list-page.component.html',
  styleUrls: ['./recepies-list-page.component.css']
})
export class RecepiesListPageComponent implements OnInit {
  public recepiServise = inject(RecepiesService);
  public recepItem: RecepItemResponse[] = []; 
  public currentDifficulty: string = 'all'; 
  public currentMealType: string = 'breakfast'; 

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public recepiService: RecepiesService
  ) {}

  ngOnInit(): void {
    this.recepiServise.getRecipes();
    
    this.route.params.subscribe(params => {
      this.currentDifficulty = params['difficulty'] || 'all';
      this.currentMealType = params['mealType'] || 'breakfast';
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.recepItem = this.recepiServise.filterRecipesByDifficulty(this.currentDifficulty);
    this.recepItem = this.recepiServise.filterRecipesByMealType(this.currentMealType);
  }

  onDifficultyChange(difficulty: string): void {
    this.currentDifficulty = difficulty;
    this.router.navigate(['/', this.currentMealType, difficulty]);
    this.applyFilters();
  }

  onMealTypeChange(mealType: string): void {
    this.currentMealType = mealType;
    this.router.navigate(['/', mealType, this.currentDifficulty]);
    this.applyFilters();
  }
}


